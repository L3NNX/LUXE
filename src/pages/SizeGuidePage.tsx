import { Link } from 'react-router-dom';

const regularSizes = [
  { size: 'X-Small (R)', widthIn: '29.9 – 34.3', lengthIn: '25.2', widthCm: '76 – 87', lengthCm: '64' },
  { size: 'Small (R)', widthIn: '35 – 39', lengthIn: '25.6', widthCm: '89 – 99', lengthCm: '65' },
  { size: 'Medium (R)', widthIn: '39.4 – 42.1', lengthIn: '26.4', widthCm: '100 – 107', lengthCm: '67' },
  { size: 'Large (R)', widthIn: '42.5 – 45.3', lengthIn: '27.6', widthCm: '108 – 115', lengthCm: '70' },
  { size: 'X-Large (R)', widthIn: '45.7 – 47.2', lengthIn: '28.7', widthCm: '116 – 120', lengthCm: '73' },
  { size: 'XX-Large (R)', widthIn: '47.6 – 50.8', lengthIn: '29.9', widthCm: '121 – 129', lengthCm: '76' },
  { size: 'XXX-Large (R)', widthIn: '51.2 – 55.1', lengthIn: '31.1', widthCm: '130 – 140', lengthCm: '79' },
];

const oversizedSizes = [
  { size: 'X-Small (O)', widthIn: '37.8 – 39.4', lengthIn: '26.8', widthCm: '96 – 100', lengthCm: '68' },
  { size: 'Small (O)', widthIn: '35.4 – 40.9', lengthIn: '27.2', widthCm: '90 – 104', lengthCm: '69' },
  { size: 'Medium (O)', widthIn: '41.3 – 43.3', lengthIn: '28', widthCm: '105 – 110', lengthCm: '71' },
  { size: 'Large (O)', widthIn: '43.7 – 45.3', lengthIn: '28.3', widthCm: '111 – 115', lengthCm: '72' },
  { size: 'X-Large (O)', widthIn: '45.7 – 46.9', lengthIn: '29.1', widthCm: '116 – 119', lengthCm: '74' },
  { size: 'XX-Large (O)', widthIn: '47.2 – 49.6', lengthIn: '29.9', widthCm: '120 – 126', lengthCm: '76' },
  { size: 'XXX-Large (O)', widthIn: '50 – 54.3', lengthIn: '31.5', widthCm: '127 – 138', lengthCm: '80' },
];

const sizeButtons = ['X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', 'XXX-Large'];

export default function SizeGuidePage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-[20px] tracking-[0.06rem] font-bold mb-6">Uppers by Size</h1>

      {/* Size Buttons */}
      <div className="flex flex-wrap gap-3 mb-12">
        {sizeButtons.map(s => (
          <Link
            key={s}
            to={`/products?size=${s}`}
            className="border border-[#d4d4d4] bg-white px-6 py-3 text-sm flex items-center gap-2 hover:border-black transition-colors"
          >
            {s} →
          </Link>
        ))}
      </div>

      {/* Size Chart + Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Chart */}
        <div className="border border-[#d4d4d4] p-4 bg-white">
          <div className="flex items-center gap-6 mb-6">
            <div className="text-center flex-shrink-0">
              <p className="text-xs font-bold mb-1">LUXE</p>
              <p className="text-xs font-bold">Sizing</p>
              <div className="text-xs mt-2 space-y-0.5">
                <p>Body Length</p>
                <p>(Collar to Hem)</p>
              </div>
              <div className="text-xs mt-2">
                <p>Chest Size</p>
                <p>(Around Body)</p>
              </div>
            </div>
          </div>

          {/* Regular Table */}
          <p className="text-xs font-bold mb-2">R = Regular</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#dfdede]">
                  <th className="text-left py-1.5 px-2 font-normal">Size</th>
                  <th className="py-1.5 px-2 font-normal" colSpan={2}>INCHES</th>
                  <th className="py-1.5 px-2 font-normal" colSpan={2}>CENTIMETERS</th>
                </tr>
                <tr className="bg-[#dfdede]">
                  <th className="text-left py-1 px-2"></th>
                  <th className="py-1 px-2 font-medium text-[#737373]">Width</th>
                  <th className="py-1 px-2 font-medium text-[#737373]">Length*</th>
                  <th className="py-1 px-2 font-medium text-[#737373]">Width</th>
                  <th className="py-1 px-2 font-medium text-[#737373]">Length*</th>
                </tr>
              </thead>
              <tbody>
                {regularSizes.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#dfdede]'}>
                    <td className="py-1.5 px-2 font-medium">{row.size}</td>
                    <td className="py-1.5 px-2 text-center">{row.widthIn}</td>
                    <td className="py-1.5 px-2 text-center">{row.lengthIn}</td>
                    <td className="py-1.5 px-2 text-center">{row.widthCm}</td>
                    <td className="py-1.5 px-2 text-center">{row.lengthCm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Oversized Table */}
          <p className="text-xs font-bold mb-2">O = Oversized</p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#dfdede]">
                  <th className="text-left py-1.5 px-2 font-normal">Size</th>
                  <th className="py-1.5 px-2 font-normal" colSpan={2}>INCHES</th>
                  <th className="py-1.5 px-2 font-normal" colSpan={2}>CENTIMETERS</th>
                </tr>
                <tr className="bg-[#dfdede]">
                  <th className="text-left py-1 px-2"></th>
                  <th className="py-1 px-2 font-medium text-[#737373]">Width</th>
                  <th className="py-1 px-2 font-medium text-[#737373]">Length*</th>
                  <th className="py-1 px-2 font-medium text-[#737373]">Width</th>
                  <th className="py-1 px-2 font-medium text-[#737373]">Length*</th>
                </tr>
              </thead>
              <tbody>
                {oversizedSizes.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#dfdede]'}>
                    <td className="py-1.5 px-2 font-medium">{row.size}</td>
                    <td className="py-1.5 px-2 text-center">{row.widthIn}</td>
                    <td className="py-1.5 px-2 text-center">{row.lengthIn}</td>
                    <td className="py-1.5 px-2 text-center">{row.widthCm}</td>
                    <td className="py-1.5 px-2 text-center">{row.lengthCm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[10px] text-[#737373] mt-2">* - Length values are averaged (they may differ)</p>
        </div>

        {/* Info */}
        <div className="text-sm leading-relaxed">
          <p className="mb-4">
            <strong>LUXE clothing</strong> is sourced from factories serving{' '}
            <strong>European and American markets</strong>, leading to <strong>size variations</strong> across brands.
            Each piece is <strong>meticulously measured</strong> and categorized to guarantee a <strong>precise fit.</strong>
          </p>
          <p>
            While the label may reflect the <strong>original brand's sizing</strong>, we advise{' '}
            <strong>relying on LUXE Size</strong> for an accurate fit.
          </p>
        </div>
      </div>
    </main>
  );
}
