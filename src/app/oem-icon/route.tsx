import { ImageResponse } from 'next/og';

/** Generates a 180x180 PNG touch/shortcut icon displaying the OEM mark in brand colors. */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ffffff',
          borderRadius: 38,
          border: '6px solid #e2e8f0',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            fontSize: 56,
            fontWeight: 900,
            letterSpacing: -2,
            lineHeight: 1,
          }}
        >
          <span style={{ color: '#e53238' }}>O</span>
          <span style={{ color: '#3665f3' }}>E</span>
          <span style={{ color: '#f5af02' }}>M</span>
        </div>
        <div
          style={{
            width: 112,
            height: 8,
            marginTop: 10,
            borderRadius: 999,
            background:
              'linear-gradient(90deg, #e53238 0%, #3665f3 35%, #f5af02 70%, #86b817 100%)',
          }}
        />
      </div>
    ),
    {
      width: 180,
      height: 180,
    }
  );
}
