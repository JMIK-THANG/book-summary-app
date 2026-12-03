const coverColors = new Map();

export function getCoverColor(url) {
  if (!coverColors.has(url)) {
    coverColors.set(url, new Promise((resolve) => {
      const image = new Image();
      image.crossOrigin = "anonymous";
      image.onerror = () => resolve(null);
      image.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = 32;
          const context = canvas.getContext("2d");
          context.drawImage(image, 0, 0, 32, 32);
          const { data } = context.getImageData(0, 0, 32, 32);
          const buckets = new Map();
          for (let i = 0; i < data.length; i += 4) {
            const [red, green, blue, alpha] = data.subarray(i, i + 4);
            if (alpha < 128 || Math.max(red, green, blue) < 24 || Math.min(red, green, blue) > 240) continue;
            const key = [red >> 5, green >> 5, blue >> 5].join(",");
            const bucket = buckets.get(key) ?? { count: 0, red: 0, green: 0, blue: 0 };
            bucket.count += 1;
            bucket.red += red;
            bucket.green += green;
            bucket.blue += blue;
            buckets.set(key, bucket);
          }
          const dominant = [...buckets.values()].sort((a, b) => b.count - a.count)[0];
          const channels = dominant && [dominant.red, dominant.green, dominant.blue]
            .map((sum) => Math.round((sum / dominant.count) * .8 + 118 * .2));
          resolve(channels ? `rgb(${channels.join(" ")})` : null);
        } catch {
          resolve(null);
        }
      };
      image.src = url;
    }));
  }
  return coverColors.get(url);
}
