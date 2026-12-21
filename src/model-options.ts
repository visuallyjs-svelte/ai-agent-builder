import { ModelOptions, VisuallyJsModel, ObjectData, Port, Group, Node } from "@visuallyjs/browser-ui"

const factories:Record<string, (o:ObjectData) => ObjectData> = {
    "decision":(data:ObjectData) => Object.assign({
        conditions:[{ id:"1", label:"Condition One" }, { id:"2", label:"Condition Two" }]
    }, data),
    "agent":(data:ObjectData) => Object.assign({
        conditions:[{ id:"1", label:"Condition One" }, { id:"2", label:"Condition Two" }],
        skills:[]
    }, data)
}

/**
 * Provide a nodeFactory, which is responsible for initializing datasets, and a port extractor function, which is responsible for locating ports on some node. The `decision` node type has ports, modelling each of the available decisions. The other node types do not.
 */
const modelOptions:ModelOptions = {
    modelLeftAttribute: "left",
    modelTopAttribute: "top",
    nodeFactory:(_model:VisuallyJsModel, type:string, data:ObjectData, continueCallback:(d:ObjectData) => void, _abortCallback:() => void) => {
        const newData = factories[type] ? factories[type](data) : data
        continueCallback(newData)
        return true
    },
    portExtractor:(o:ObjectData) => {
        return o.conditions || []
    },
    portUpdater:(data:ObjectData, _nodeOrGroup:Node|Group, portTypes:Array<Port>):ObjectData => {
        return Object.assign(data, {
            conditions:portTypes.map(p => p.data)
        })
    }
}

export default modelOptions
