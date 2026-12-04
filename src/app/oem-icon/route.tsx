import { ImageResponse } from 'next/og';

/** Generates a 180x180 PNG touch/shortcut icon displaying the OEM mark in high contrast. */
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
          // background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          background: '#ffffff',
          borderRadius: 40,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            fontSize: 64,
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
            width: 132,
            height: 12,
            marginTop: 14,
            borderRadius: 999,
            background:
              'linear-gradient(90deg, #e53238 0%, #3665f3 32%, #f5af02 65%, #86b817 100%)',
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
