import { useEffect } from 'react';

const useWow = () => {
  useEffect(() => {
    const initWow = () => {
      import('wowjs').then((module) => {
        const WOW = module.default;
        const wow = new WOW.WOW({
          boxClass: 'wow',
          animateClass: 'animated',
          offset: 80,
          mobile: true,
          live: true,
        });

        // Guard against SVGAnimatedString: CSS animations on SVG children (e.g.
        // .feature-card.two:hover .icon > svg) bubble animationend up to the .wow
        // parent. WOW.js's resetAnimation then gets event.target = SVG element,
        // where .className is SVGAnimatedString (not a string), crashing .replace().
        const _resetAnimation = wow.resetAnimation.bind(wow);
        wow.resetAnimation = function(event) {
          const target = event.target || event.srcElement;
          if (target && typeof target.className !== 'string') return;
          _resetAnimation(event);
        };

        wow.init();
      });
    };

    if (typeof window !== 'undefined') {
      initWow();

      const handleRouteChange = () => {
        if (typeof window.WOW !== 'undefined') {
          window.WOW.sync();
        }
      };

      // Listen for route changes
      document.addEventListener('routeChangeComplete', handleRouteChange);

      return () => {
        document.removeEventListener('routeChangeComplete', handleRouteChange);
      };
    }
  }, []);
};

export default useWow;
