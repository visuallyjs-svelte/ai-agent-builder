import { EVENT_TAP } from "@visuallyjs/browser-ui";
import WorkflowNode from "./components/WorkflowNode.svelte";
import TriggerNode from "./components/TriggerNode.svelte";
import DecisionNode from "./components/DecisionNode.svelte";
import AgentNode from "./components/AgentNode.svelte";
import PlaceholderNode from "./components/PlaceholderNode.svelte";
import EdgeOverlay from "./EdgeOverlay.svelte";
export default function getViewOptions(selectTrigger, addSkill) {
  return {
    vertices: {
      nodeTypes: {
        trigger: {
          component: TriggerNode,
          events: {
            [EVENT_TAP]: p => {
              if (p.obj.data.provider && p.obj.data.trigger) {
                p.model.setSelection(p.obj);
              }
            }
          }
        },
        decision: {
          component: DecisionNode,
          parent: "default"
        },
        agent: {
          component: AgentNode,
          parent: "default"
        },
        placeholder: {
          component: PlaceholderNode
        },
        default: {
          component: WorkflowNode,
          events: {
            [EVENT_TAP]: p => {
              p.model.setSelection(p.obj);
            }
          }
        }
      }
    },
    edgeTypes: {
      default: {
        overlays: [{
          component: EdgeOverlay,
          options: {
            location: 0.5
          }
        }]
      },
      placeholder: {
        cssClass: "vjs-ai-placeholder-edge"
      }
    }
  };
}
