import { useEffect, useState } from 'react';

const DottedLabel = ({ baseText = "Test", interval = 500 }) => {
  const [dotCount, setDotCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDotCount((prev) => (prev + 1) % 4); // Cycle: 0 → 1 → 2 → 3 → 0
    }, interval);

    return () => clearInterval(timer);
  }, [interval]);

  return (
    <label style={{ fontSize: '18px', fontFamily: 'Gilroy-Bold', marginBottom: '15px' }}>
      {baseText + '.'.repeat(dotCount)}
    </label>
  );
};

export default DottedLabel;
