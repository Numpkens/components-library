import { useState } from 'react'
import './App.css'

// Import your new components from their folders
import Badge from './components/Badge'
import Banner from './components/Banner'
import Card from './components/Card'
import Testimonal from './components/Testimonal'
import Toast from './components/Toast'
import Tooltip from './components/Tooltip'


function App() {
  const [count, setCount] = useState(0)
  
  return (
    <div>
      {/* Render your new components here! */}
      <Badge text="New" type="success" />
      <Badge text="Limited" type="warning" />
      <Badge text="Out of Stock" type="error" />
      <Badge text="Beta" type="info" />

      {/* Success Banner */}
      <Banner type="success" text="Congratulations!">
        <p style={{ margin: 0 }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam.</p>
      </Banner>

      {/* Attention Banner */}
      <Banner type="attention" text="Attention">
        <p style={{ margin: 0 }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam quo totam eius aperiam dolorum.</p>
      </Banner>

      {/* Error Banner */}
      <Banner type="error" text="There is a problem with your application">
        <p style={{ margin: 0 }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam quo totam eius aperiam dolorum.</p>
      </Banner>

      {/* Info Banner */}
      <Banner type="info" text="Update available">
        <p style={{ margin: 0 }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam.</p>
      </Banner>
    </div>
  );
}

export default App;
