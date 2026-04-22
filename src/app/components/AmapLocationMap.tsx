import { useEffect, useRef, useState } from 'react';

type AmapLocationMapProps = {
  companyName: string;
  address: string;
  className?: string;
};

declare global {
  interface Window {
    AMap?: any;
    _AMapSecurityConfig?: {
      securityJsCode?: string;
    };
  }
}

const DEFAULT_CENTER: [number, number] = [118.384377, 31.307411];
let amapScriptPromise: Promise<void> | null = null;

function loadAmapScript(key: string): Promise<void> {
  if (window.AMap) {
    return Promise.resolve();
  }

  if (amapScriptPromise) {
    return amapScriptPromise;
  }

  amapScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://webapi.amap.com/maps?v=2.0&key=${encodeURIComponent(
      key,
    )}&plugin=AMap.Geocoder`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('高德地图脚本加载失败'));
    document.head.appendChild(script);
  });

  return amapScriptPromise;
}

export function AmapLocationMap({ companyName, address, className }: AmapLocationMapProps) {
  const apiKey = import.meta.env.VITE_AMAP_KEY?.trim();
  const securityJsCode = import.meta.env.VITE_AMAP_SECURITY_CODE?.trim();
  const mapStyle = import.meta.env.VITE_AMAP_STYLE?.trim();
  const mapRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(Boolean(apiKey));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!apiKey) {
      setLoading(false);
      setError('未配置高德地图 Key');
      return;
    }

    let disposed = false;
    let mapInstance: any = null;

    async function initMap() {
      setLoading(true);
      setError(null);

      if (securityJsCode) {
        window._AMapSecurityConfig = { securityJsCode };
      }

      await loadAmapScript(apiKey);
      if (disposed || !mapRef.current || !window.AMap) {
        return;
      }

      const AMap = window.AMap;
      mapInstance = new AMap.Map(mapRef.current, {
        zoom: 15,
        center: DEFAULT_CENTER,
        viewMode: '3D',
        resizeEnable: true,
        mapStyle: mapStyle || undefined,
      });

      const marker = new AMap.Marker({
        position: DEFAULT_CENTER,
        title: companyName,
      });
      mapInstance.add(marker);

      const infoWindow = new AMap.InfoWindow({
        offset: new AMap.Pixel(0, -26),
        content: `<div style="padding: 8px 10px; line-height: 1.5;">
            <div style="font-weight: 600; margin-bottom: 4px;">${companyName}</div>
            <div style="color: #4b5563; font-size: 13px;">${address}</div>
          </div>`,
      });

      const openInfo = (position: [number, number]) => {
        infoWindow.open(mapInstance, position);
      };

      marker.on('click', () => {
        const pos = marker.getPosition();
        if (pos) {
          openInfo([pos.lng, pos.lat]);
        }
      });

      openInfo(DEFAULT_CENTER);
      setLoading(false);

      if (typeof AMap.Geocoder === 'function') {
        const geocoder = new AMap.Geocoder({ city: '芜湖市' });
        geocoder.getLocation(address, (status: string, result: any) => {
          if (disposed) {
            return;
          }

          if (status !== 'complete' || !result?.geocodes?.length) {
            return;
          }

          const loc = result.geocodes[0].location;
          const lng = typeof loc?.getLng === 'function' ? loc.getLng() : loc?.lng;
          const lat = typeof loc?.getLat === 'function' ? loc.getLat() : loc?.lat;
          if (typeof lng === 'number' && typeof lat === 'number') {
            const position: [number, number] = [lng, lat];
            marker.setPosition(position);
            mapInstance.setCenter(position);
            openInfo(position);
          }
        });
      }
    }

    initMap().catch(() => {
      if (!disposed) {
        setError('地图加载失败，请检查 Key、安全密钥和域名白名单。');
        setLoading(false);
      }
    });

    return () => {
      disposed = true;
      if (mapInstance) {
        mapInstance.destroy();
      }
    };
  }, [address, apiKey, companyName, mapStyle, securityJsCode]);

  if (!apiKey) {
    return (
      <div className={`bg-gray-100 rounded-2xl h-80 border border-gray-200 flex items-center justify-center p-6 ${className ?? ''}`}>
        <p className="text-sm text-gray-600 text-center">
          未配置高德地图 Key，请在 `.env.local` 中设置 `VITE_AMAP_KEY`。
        </p>
      </div>
    );
  }

  return (
    <div className={`relative bg-gray-100 rounded-2xl h-80 border border-gray-200 overflow-hidden ${className ?? ''}`}>
      <div ref={mapRef} className="h-full w-full" />

      {loading ? (
        <div className="absolute inset-0 bg-white/60 flex items-center justify-center text-sm text-gray-600">
          地图加载中...
        </div>
      ) : null}

      {error ? (
        <div className="absolute inset-x-4 bottom-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </div>
      ) : null}
    </div>
  );
}
