<script>
  import { iconBase } from '../model-operations';
  import Providers from '../providers';
  import { DatasetIndex } from '@visuallyjs/browser-ui';
  let props = $props();
  let providers = $state.raw([]);
  let searchTerm = $state.raw('');
  let isTrigger = $derived.by(() => props.context?.action === 'set-trigger');
  let dataUrl = $derived.by(() => (isTrigger ? '/triggers.json' : '/actions.json'));
  let itemsKey = $derived.by(() => (isTrigger ? 'triggers' : 'actions'));
  let index = $derived.by(
    () =>
      new DatasetIndex({
        fields: ['name', 'desc', 'provider'],
      }),
  );
  $effect(() => {
    fetch(dataUrl)
      .then((response) => response.json())
      .then((data) => {
        // Ensure each provider has an icon if not present in the json
        const enrichedData = data.map((p) => {
          if (!p.icon) {
            const providerInfo = Providers.find((pr) => pr.id === p.provider);
            return {
              ...p,
              icon: providerInfo?.icon,
            };
          }
          p[itemsKey].forEach((item) => (item.provider = p.provider));
          return p;
        });
        providers = enrichedData;
        index.clear();
        enrichedData.forEach((p) => {
          index.addAll(...p[itemsKey]);
        });
      })
      .catch((error) => console.error('Error loading data:', error));
  });
  let matchingIds = $derived.by(() => {
    if (!searchTerm) return null;
    const hits = index.search(searchTerm);
    return new Set(hits.map((h) => h.document.id));
  });
  const handleItemClick = (item, provider) => {
    if (props.onSelect) {
      props.onSelect(
        {
          ...item,
          provider: provider.provider,
          providerIcon: provider.icon,
        },
        props.context,
      );
    }
  };
  let title = $derived(props.context?.title || (isTrigger ? 'Select a Trigger' : 'Select an Action'));
  let excludedActionIds = $derived(new Set((props.context?.excludedActions || []).map((a) => a.id)));
</script>

<div class="action-browser">
  <div class="action-browser-header">
    <div class="action-browser-header-title">
      <h3>{title}</h3>
      <input
        type="text"
        placeholder="search"
        value={searchTerm}
        oninput={(e) => (searchTerm = e.target.value)}
        class="action-browser-search"
      />
    </div>
    <button class="close-button" onclick={props.onClose}>
      <img src="/icons/close.svg" width="24" height="24" alt="Close" />
    </button>
  </div>
  <div class="action-browser-content">
    {#each providers as provider}{@const filteredItems = provider[itemsKey].filter(
        (item) => !matchingIds || matchingIds.has(item.id),
      )}{#if !(filteredItems.length === 0)}<div class="provider-section">
          <div class="provider-header">
            <div class="provider-header-icon-container">
              <img
                src={`${iconBase}/${provider.icon}`}
                alt={provider.provider}
                class="provider-header-icon"
                onerror={(e) => (e.target.style.display = 'none')}
              />
            </div>
            <h2 class="provider-name">{provider.provider}</h2>
          </div>
          <div class="actions-grid">
            {#each filteredItems as item}{@const isExcluded = excludedActionIds.has(item.id)}
              <div
                class={`action-card ${isExcluded ? 'action-card-disabled' : ''}`}
                style:opacity={isExcluded ? 0.5 : null}
                style:pointer-events={isExcluded ? 'none' : null}
                style:filter={isExcluded ? 'grayscale(100%)' : null}
                onclick={() => !isExcluded && handleItemClick(item, provider)}
              >
                <div class="action-card-left">
                  <img
                    src={`${iconBase}/${provider.icon}`}
                    alt={provider.provider}
                    class="action-card-icon"
                    onerror={(e) => (e.target.style.display = 'none')}
                  />
                </div>
                <div class="action-card-content">
                  <div class="action-card-name">{item.name}</div>
                  <div class="action-card-desc">{item.desc}</div>
                </div>
              </div>{/each}
          </div>
        </div>{/if}{/each}
  </div>
</div>
