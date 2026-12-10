import {
    PlainArrowOverlay,
    HierarchyLayout,
    AnchorSpec,
    AnchorLocations,
    Node,
    VisuallyJsModel
} from "@visuallyjs/browser-ui";
import getViewOptions from "./view-options.tsx";

const getRenderOptions = (selectTrigger:(obj:Node, model:VisuallyJsModel) => any, addSkill:(obj:Node, model:VisuallyJsModel) => any) => {
    const { vertices, edgeTypes } = getViewOptions(selectTrigger, addSkill)
    return {
        edges:{
            types: edgeTypes,
            anchors:[AnchorLocations.ContinuousBottom, AnchorLocations.Top] as [AnchorSpec, AnchorSpec],
            detachable:false,
            targetMarker:{
                type:PlainArrowOverlay.type,
                options:{ width:12, length:12 }
            }
        },
        zoomToFit:true,
        
        layout:{
            type:HierarchyLayout.type,
            options:{ padding:{x:80, y:100 } }
        },
        
        relayoutOnVertexRemove:true,
        relayoutOnEdgeConnect:true,
        relayoutOnResize:true,  // when a node changes size, run the layout again. we dont switch this on by default but with the hierarchy layout it can be a good idea.
        vertices: { ...vertices, draggable: false, dragOptions: {
            cssFilter:".vjs-ai-node-add-button, .vjs-ai-node-add-button *"
        } }
}
    }
export default getRenderOptions
