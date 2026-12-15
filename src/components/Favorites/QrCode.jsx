import { useEffect, useState } from 'react';

// QR code of a text; the encoder is loaded on first use, so it does not weigh on the list
export default function QrCode({ text, label }) {
    const [svg, setSvg] = useState(null);

    useEffect(() => {
        let active = true;
        import('uqr').then(({ renderSVG }) => {
            // dark modules on white with a wide quiet zone: cameras read that best
            if (active) setSvg(renderSVG(text, { ecc: 'M', border: 2, blackColor: '#120e08', whiteColor: '#ffffff' }));
        });
        return () => { active = false; };
    }, [text]);

    // the svg is built by uqr from our own link, it contains no user input
    return <div className="qr-code" role="img" aria-label={label} dangerouslySetInnerHTML={svg ? { __html: svg } : undefined} />;
}
