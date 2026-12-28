"""Run with python study.py. No network or learner data required."""
import json
import platform
from importlib.metadata import version
import numpy as np
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score, brier_score_loss
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler


def fisher():
    # Fisher (1936), Table II and p. 182. Column order follows Table I.
    x, y = load_iris(return_X_y=True)
    a, b = x[y == 0], x[y == 1]
    u, v = a.mean(0), b.mean(0)
    scatter = (a-u).T @ (a-u) + (b-v).T @ (b-v)
    w = np.linalg.solve(scatter, v-u)
    w /= w[0]
    reference = np.array([1, 5.9037, -7.1299, -10.1036])
    gap = np.max(np.abs(w-reference))
    assert np.allclose(v-u, [.930, -.658, 2.798, 1.080])
    # Recompute from Fisher's published intermediate values (Table IV).
    printed_inverse = np.array([
        [.1187161, -.0668666, -.0816158, .0396350],
        [-.0668666, .1452736, .0334101, -.1107529],
        [-.0816158, .0334101, .2193614, -.2720206],
        [.0396350, -.1107529, -.2720206, .8945506]])
    via_table = printed_inverse @ (v-u)
    via_table /= via_table[0]
    assert np.array_equal(via_table.round(4), reference)
    assert gap < .0002
    return dict(via_table_IV=via_table.tolist(), means_cm=[u.tolist(), v.tolist()], direction=w.tolist(),
                paper=reference.tolist(), max_abs_gap=float(gap),
                projected_means_cm=[float(u@w), float(v@w)])


def orders():
    # One row per independent order in chronological order.
    # All variables are artificial. Late labels are available before the next split.
    rng = np.random.default_rng(519)
    n = 2400
    distance = rng.uniform(1, 30, n)
    load = rng.normal(0, 1, n)
    X = np.column_stack([distance, load])
    logits = -3 + .085*distance + .9*load
    y = rng.binomial(1, 1/(1+np.exp(-logits)))
    tr, val, te = slice(0, 1400), slice(1400, 1900), slice(1900, n)
    def predict(features):
        model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500))
        model.fit(features[tr], y[tr])
        return model.predict_proba(features)[:, 1]
    full = predict(X)
    # Costs in teaching units, false alarm 1, missed delay 5.
    def losses(p, part, threshold):
        return np.where(p[part] >= threshold, 1-y[part], 5*y[part])
    grid = np.arange(1, 20)/20
    models = {'constant': np.full(n, y[tr].mean()), 'distance': predict(X[:, :1]),
              'both': full, 'invalid_future_label': predict(np.column_stack([X,y]))}
    cuts = {k:float(min(grid, key=lambda t: losses(p,val,t).sum()))
            for k,p in models.items()}
    def confusion(p, part, cut):
        observed, flag = y[part] == 1, p[part] >= cut
        counts = dict(TP=int((flag & observed).sum()), FP=int((flag & ~observed).sum()),
                      TN=int((~flag & ~observed).sum()), FN=int((~flag & observed).sum()))
        assert sum(counts.values()) == len(observed)
        assert counts["FP"] + 5*counts["FN"] == losses(p,part,cut).sum()
        return counts
    validation = {f"{t:.2f}":confusion(full,val,t) for t in grid}
    def evaluate(k, p):
        return dict(threshold=cuts[k], test_counts=confusion(p,te,cuts[k]),
                    auc=roc_auc_score(y[te],p[te]),
                    brier=brier_score_loss(y[te],p[te]),
                    cost=int(losses(p,te,cuts[k]).sum()))
    results = {k:evaluate(k,p) for k,p in models.items()}
    # Paired, test-only bootstrap. Same indices for both policies.
    delta = losses(full,te,cuts['both'])-losses(models['constant'],te,cuts['constant'])
    reps = np.random.default_rng(513).choice(delta, (2000,len(delta))).mean(1)
    return dict(positives=[int(y[s].sum()) for s in (tr,val,te)], models=results,
                both_validation_counts=validation,
                mean_cost_change=float(delta.mean()),
                percentile95=np.quantile(reps,[.025,.975]).tolist())


def attention():
    # Single causal head, one query attends only to positions 0 and 1.
    q = np.array([1., 1.])
    K = np.array([[1.,0.], [1.,1.], [4.,4.]])
    V = np.array([2.,8.,100.])
    def forward(x):
        score = K@x/np.sqrt(len(x))
        score[2] = -np.inf
        p = np.exp(score-score.max())
        p /= p.sum()
        return p, float(p@V)
    p, out = forward(q)
    grad = K.T@(p*(V-out))/np.sqrt(len(q))
    h = 1e-5
    fd = [(forward(q+h*b)[1]-forward(q-h*b)[1])/(2*h) for b in np.eye(2)]
    assert p[2] == 0 and np.allclose(grad, fd, rtol=0, atol=1e-7)
    V[2] = 0.
    assert forward(q)[1] == out
    return dict(weights=p.tolist(), value=out, gradient=grad.tolist(), finite_diff=fd)


if __name__ == '__main__':
    env = dict(python=platform.python_version(), os=platform.system(),
               arch=platform.machine(), packages={p:version(p) for p in
               ['numpy','scipy','scikit-learn','joblib','threadpoolctl']})
    print(json.dumps(dict(environment=env, fisher=fisher(), orders=orders(),
                          attention=attention()), indent=2, allow_nan=False))
