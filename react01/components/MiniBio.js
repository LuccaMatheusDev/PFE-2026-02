import Profile from './Profile'

export default function MiniBio() {
  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', width: '300px' }}>
      <Profile />
      <p style={{ textAlign: 'center', marginTop: '10px' }}>
        Apendendo aos poucos.
      </p>
    </div>
  )
}