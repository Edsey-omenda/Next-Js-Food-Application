// Draws a plate of food for recipes that have no photo yet.
const wobble = (index, salt) => {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
};
const round = (value) => Math.round(value * 10) / 10;

function pieces(count, spread, salt) {
  return Array.from({ length: count }, (_, index) => {
    const angle = wobble(index, salt) * Math.PI * 2;
    const reach = Math.sqrt(wobble(index, salt + 1)) * spread;
    return {
      x: round(250 + Math.cos(angle) * reach),
      y: round(150 + Math.sin(angle) * reach),
      turn: Math.round(wobble(index, salt + 2) * 360),
      size: round(5 + wobble(index, salt + 3) * 6),
    };
  });
}

export default function DishArt({ title, art = {}, className }) {
  const { base = "#b5783a", bits = ["#f0c64e", "#c8452b", "#5d9440"], shape } = art;
  const salt = title.length;

  return (
    <svg className={className} viewBox="0 0 500 300" role="img" aria-label={`Drawing of ${title}`} preserveAspectRatio="xMidYMid slice">
      <rect width="500" height="300" fill="#1d1512" />
      <circle cx="250" cy="150" r="260" fill="#3a2318" opacity="0.7" />
      <ellipse cx="256" cy="162" rx="132" ry="128" fill="#000" opacity="0.4" />
      <circle cx="250" cy="150" r="126" fill={shape === "bowl" ? "#59453c" : "#e6ddd0"} />
      <circle cx="250" cy="150" r="104" fill={shape === "bowl" ? "#33241d" : "#d3c7b7"} />

      {shape === "flat" &&
        [10, 0, -10].map((offset, index) => (
          <g key={offset}>
            <circle cx={250 + offset} cy={150 + offset / 2} r="88" fill={base} stroke={bits[0]} strokeWidth="2" />
            {index === 2 &&
              pieces(26, 76, salt).map((bit, spot) => (
                <circle key={spot} cx={bit.x + offset} cy={bit.y + offset / 2} r={bit.size} fill={bits[spot % bits.length]} opacity="0.65" />
              ))}
          </g>
        ))}

      {shape === "dome" && (
        <>
          <circle cx="250" cy="150" r="84" fill={bits[1]} />
          <circle cx="247" cy="146" r="76" fill={base} />
          <circle cx="236" cy="132" r="42" fill={bits[0]} opacity="0.7" />
        </>
      )}

      {shape === "wedges" &&
        [[205, 118, 10], [282, 112, 70], [244, 158, 200], [192, 186, 130], [300, 186, 300]].map(([x, y, turn], index) => (
          <path key={index} d="M0-40Q8-42 40 24Q38 34 0 32Q-38 34-40 24Q-8-42 0-40Z" transform={`translate(${x} ${y}) rotate(${turn})`} fill={index % 2 ? bits[0] : base} stroke={bits[1]} strokeWidth="4" />
        ))}

      {(!shape || shape === "bowl") && (
        <>
          <circle cx="250" cy="150" r="92" fill={base} />
          {pieces(110, 86, salt).map((bit, index) => (
            <ellipse key={index} cx={bit.x} cy={bit.y} rx={bit.size} ry={round(bit.size * 0.6)} transform={`rotate(${bit.turn} ${bit.x} ${bit.y})`} fill={bits[index % bits.length]} />
          ))}
        </>
      )}
    </svg>
  );
}
