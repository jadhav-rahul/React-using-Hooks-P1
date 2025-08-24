import {useState} from 'react'

import {AppContainer, LockImg, Heading, LockBtn} from './styledComponents'

const Unlock = () => {
  const [isLock, setLockState] = useState(true)

  const changeLockState = () => {
    setLockState(prevState => !prevState)
  }

  return (
    <AppContainer>
      <LockImg
        src={
          isLock
            ? 'https://assets.ccbp.in/frontend/hooks/lock-img.png'
            : 'https://assets.ccbp.in/frontend/hooks/unlock-img.png'
        }
        alt={isLock ? 'lock' : 'unlock'}
      />
      <Heading>Your Device is {isLock ? 'Locked' : 'Unlocked'}</Heading>
      <LockBtn type="button" onClick={changeLockState}>
        {isLock ? 'Unlock' : 'Lock'}
      </LockBtn>
    </AppContainer>
  )
}

export default Unlock
