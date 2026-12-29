// Carry semantic identity through an SVG redraw even when a new annotation appears.
export const mark=(id,shape)=>shape.replace(/^<(\w+)/,'<$1 data-key="'+id+'"')
