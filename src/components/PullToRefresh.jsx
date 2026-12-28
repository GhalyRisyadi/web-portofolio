import { useEffect, useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const PULL_THRESHOLD = 58;
const MAX_PULL = 72;

export default function PullToRefresh() {
  const { t } = useLanguage();
  const indicatorRef = useRef(null);

  useEffect(() => {
    const indicator = indicatorRef.current;
    if (!indicator) return undefined;

    let startX = 0;
    let startY = 0;
    let pullDistance = 0;
    let tracking = false;
    let refreshing = false;
    let refreshTimer = 0;

    const resetIndicator = () => {
      indicator.dataset.pulling = 'false';
      indicator.dataset.ready = 'false';
      indicator.dataset.refreshing = 'false';
      indicator.setAttribute('aria-hidden', 'true');
      indicator.style.setProperty('--pull-distance', '0px');
      indicator.style.setProperty('--pull-rotation', '0deg');
      pullDistance = 0;
    };

    const onTouchStart = (event) => {
      if (
        !window.matchMedia('(max-width: 600px)').matches ||
        window.scrollY > 0 ||
        document.documentElement.classList.contains('menu-open') ||
        event.touches.length !== 1 ||
        refreshing
      ) return;

      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
      pullDistance = 0;
      tracking = true;
    };

    const onTouchMove = (event) => {
      if (!tracking || refreshing) return;

      if (event.touches.length !== 1) {
        tracking = false;
        resetIndicator();
        return;
      }

      if (window.scrollY > 0 || document.documentElement.classList.contains('menu-open')) {
        tracking = false;
        resetIndicator();
        return;
      }

      const touch = event.touches[0];
      if (!touch) return;

      const deltaX = touch.clientX - startX;
      const deltaY = touch.clientY - startY;
      if (deltaY < 0) {
        tracking = false;
        resetIndicator();
        return;
      }
      if (deltaY < 8) return;
      if (deltaY <= Math.abs(deltaX)) {
        tracking = false;
        resetIndicator();
        return;
      }

      if (event.cancelable) event.preventDefault();

      pullDistance = Math.min((deltaY - 8) * .75, MAX_PULL);
      indicator.dataset.pulling = 'true';
      indicator.dataset.ready = pullDistance >= PULL_THRESHOLD ? 'true' : 'false';
      indicator.style.setProperty('--pull-distance', `${pullDistance}px`);
      indicator.style.setProperty('--pull-rotation', `${pullDistance * 5}deg`);
    };

    const onTouchEnd = () => {
      if (!tracking) return;
      tracking = false;

      if (pullDistance >= PULL_THRESHOLD) {
        refreshing = true;
        indicator.dataset.pulling = 'false';
        indicator.dataset.ready = 'true';
        indicator.dataset.refreshing = 'true';
        indicator.setAttribute('aria-hidden', 'false');
        indicator.style.setProperty('--pull-distance', `${PULL_THRESHOLD}px`);
        refreshTimer = window.setTimeout(() => window.location.reload(), 500);
        return;
      }

      resetIndicator();
    };

    const onTouchCancel = () => {
      tracking = false;
      if (!refreshing) resetIndicator();
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchCancel, { passive: true });

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchCancel);
      if (refreshTimer) window.clearTimeout(refreshTimer);
    };
  }, []);

  return (
    <div
      ref={indicatorRef}
      className="pull-refresh"
      data-pulling="false"
      data-ready="false"
      data-refreshing="false"
      role="status"
      aria-label={t('common.refreshing')}
      aria-live="polite"
      aria-hidden="true"
    >
      <span className="pull-refresh__spinner" />
    </div>
  );
}
