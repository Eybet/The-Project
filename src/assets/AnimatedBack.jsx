import { useEffect, useRef } from "react";

const MatrixBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = canvasRef.current.parentElement;
    if (!container) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    
    // Get container dimensions
    const containerRect = container.getBoundingClientRect();
    let W = (canvas.width = containerRect.width);
    let H = (canvas.height = containerRect.height);
    let pixels = [];

    // Canvas styling - position relative to container
    canvas.style.position = "absolute";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.zIndex = "-1";
    canvas.style.pointerEvents = "none";

    // Append to container
    container.appendChild(canvas);
    container.style.position = "relative"; // Ensure container can position children

    // Initialize pixels - adjust range based on container size
    const xRange = Math.min(400, W * 0.8);
    const zRange = Math.min(250, H * 0.6);
    
    for (let x = -xRange; x < xRange; x += 5) {
      for (let z = -zRange; z < zRange; z += 5) {
        pixels.push({ x: x, y: H * 0.1, z: z });
      }
    }

    // Convert #5433EB to RGB
    const colorRGB = {
      r: 84,   // 0x54
      g: 51,   // 0x33
      b: 235   // 0xEB
    };

    function render(ts) {
      var imageData = ctx.getImageData(0, 0, W, H),
          len = pixels.length,
          fov = Math.min(250, H * 0.4), // Adjust fov based on container height
          pixel, scale,
          x2d, y2d, c;

      for (var i = 0; i < len; i++) {
        pixel = pixels[i];
        scale = fov / (fov + pixel.z);
        x2d = pixel.x * scale + W / 2;
        y2d = pixel.y * scale + H / 2;
        if(x2d >= 0 && x2d <= W && y2d >= 0 && y2d <= H) {
          c = (Math.round(y2d) * imageData.width + Math.round(x2d)) * 4;
          imageData.data[c] = colorRGB.r;     // Red
          imageData.data[c + 1] = colorRGB.g; // Green
          imageData.data[c + 2] = colorRGB.b; // Blue
          imageData.data[c + 3] = 255;        // Alpha
        }
        pixel.z -= 0.4;
        pixel.y = H / 14 + Math.sin(i / len * 15 + (ts / 450)) * 10;
        if (pixel.z < -fov) pixel.z += 2 * fov;
      }
      ctx.putImageData(imageData, 0, 0);
    }

    function drawFrame(ts) {
      requestAnimationFrame(drawFrame);
      ctx.fillStyle = '#17293a';
      ctx.fillRect(0, 0, W, H);
      render(ts);
    }

    // Start animation
    drawFrame();

    // Resize handling - now based on container
    const handleResize = () => {
      const containerRect = container.getBoundingClientRect();
      W = canvas.width = containerRect.width;
      H = canvas.height = containerRect.height;
      ctx.fillStyle = '#17293a';
      ctx.fillRect(0, 0, W, H);
    };

    // Use ResizeObserver for container resize detection
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      canvas.remove();
    };
  }, []);

  return <div ref={canvasRef} />;
};

export default MatrixBackground;