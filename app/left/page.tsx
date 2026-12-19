'use client';

import React from 'react';

// Shown after a person leaves a call. It is open to guests: the home page needs the
// password, so a guest must not land there.
export default function LeftPage() {
  return (
    <main data-lk-theme="default" style={{ height: '100%' }}>
      <div style={{ display: 'grid', placeItems: 'center', height: '100%', padding: '1rem' }}>
        <div style={{ textAlign: 'center' }}>
          <p>
            Вы вышли из звонка. Вкладку можно закрыть.
            <br />
            You left the call. You can close this tab.
          </p>
          <button
            className="lk-button"
            style={{ marginTop: '1rem' }}
            onClick={() => window.history.back()}
          >
            Вернуться в звонок / Rejoin
          </button>
        </div>
      </div>
    </main>
  );
}
