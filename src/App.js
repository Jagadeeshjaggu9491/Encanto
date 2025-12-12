import React, {useState, useEffect} from 'react';
import Home from './pages/Home';
import OffcanvasNav from './components/OffcanvasNav';
import IntroPopup from './components/IntroPopup';
import Form from './components/Form';

export default function App () {
  const [showFormPopup, setShowFormPopup] = useState (false);
  const [introShown, setIntroShown] = useState (false);

  useEffect (() => {
    // show intro on first mount
    setTimeout (() => setIntroShown (true), 700);
  }, []);

  return (
    <div className="app-root bg-black text-light">
      {/* <OffcanvasNav onOpenForm={() => setShowFormPopup (true)} /> */}
      <Home onOpenForm={() => setShowFormPopup (true)} />

      {/* Intro popup - shows once on load */}
      <IntroPopup
        show={introShown}
        onClose={() => setIntroShown (false)}
        onOpenForm={() => {
          setShowFormPopup (true);
          setIntroShown (false);
        }}
      />

      {/* Form popup - reusable form component used as modal */}
      {/* Form Popup */}
      <div
        className={`modal fade ${showFormPopup ? 'show d-block' : ''}`}
        tabIndex={-1}
        style={{background: 'rgba(0,0,0,0.6)'}}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content bg-dark border-0 p-4">
            <div className="modal-header border-0">
              <h5 className="modal-title text-white">Enquire Now</h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                onClick={() => setShowFormPopup (false)}
              />
            </div>

            <div className="modal-body">
              <Form type="popup" onSuccess={() => setShowFormPopup (false)} />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
