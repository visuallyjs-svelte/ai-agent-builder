<script>
  import { deleteVertex } from '../model-operations';
  import { getDownstreamVertices } from '@visuallyjs/browser-ui';
  import { PopupContext } from '../App.js';
  import DeleteSomething from './DeleteSomething.svelte';
  import { getContext } from 'svelte';
  let props = $props();
  const popup = getContext(PopupContext);
</script>

<DeleteSomething
  label={props.label}
  handler={(e) => {
    e.stopPropagation();
    const ds = getDownstreamVertices(props.vertex, false);
    if (ds.length > 0) {
      popup.value.confirm({
        title: 'Delete Node?',
        message: 'This node has downstream vertices which will also be deleted. Are you sure?',
        onConfirm: () => deleteVertex(props.vertex, props.model),
      });
    } else {
      deleteVertex(props.vertex, props.model);
    }
  }}
></DeleteSomething>
