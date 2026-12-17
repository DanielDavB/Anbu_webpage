import React from 'react'
import ReactDOM from 'react-dom/client'
import { Stage } from './animations'
import { PromoVideo } from './VideoScenes'
import './tokens.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Stage width={1920} height={1080} duration={30} background="#0A0A0A" persistKey="anbu-promo">
      <PromoVideo />
    </Stage>
  </React.StrictMode>,
)
