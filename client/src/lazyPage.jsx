import { lazy, useState } from "react";

// A page whose code is fetched when it is first shown, or earlier through
// "preload". A preloaded page appears at once, without a blank frame
const lazyPage = (load) => {
  let LoadedPage = null;
  const LazyPage = lazy(load);

  const Page = () => {
    // Decided once, so a page never restarts while it is on screen
    const [Component] = useState(() => LoadedPage ?? LazyPage);
    return <Component />;
  };

  Page.preload = async () => {
    try {
      LoadedPage = (await load()).default;
    } catch {
      // Not needed yet: opening the page tries again, and reports a failure
    }
  };

  return Page;
};

export default lazyPage;
