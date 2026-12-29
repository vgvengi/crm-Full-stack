import { useState } from 'react'


function NotePanelSamp() {
  const [textValue, setTextValue] = useState('');
  return (
    <div>

      <textarea 
      placeholder='write something here ....'
      value={textValue}
      onChange={(event) => setTextValue(event.target.value)}
      />
      </div>

  )
}

export default NotePanelSamp