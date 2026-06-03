// Inside your useEffect for chart initialization
useEffect(() => {
  if (!chartContainerRef.current) return;

  const chart = createChart(chartContainerRef.current, {
    // ... (your existing chart configuration)
  });

  // ... (rest of your initialization logic)

  chartRef.current = chart;

  const handleResize = () => {
    if (chartContainerRef.current) {
      chart.applyOptions({
        width: chartContainerRef.current.clientWidth,
        height: chartContainerRef.current.clientHeight,
      });
    }
  };

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
    // Updated cleanup logic
    if (chartRef.current) {
      chartRef.current.remove();
      chartRef.current = null;
    }
  };
}, []);