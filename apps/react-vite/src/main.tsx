import React from 'react';
import {createRoot} from 'react-dom/client';
import App from '../../../packages/ui/src/App';
createRoot(document.getElementById('root')!).render(<React.StrictMode><App assetBase={`${import.meta.env.BASE_URL}uivaro/folio`}/></React.StrictMode>);
