import { profile } from '../data/profile'
export default function ProfileFrame() {
  const initials = profile.name.split(' ').map(w => w[0]).join('')
  return (<div className="frame">
    <div className="ring" />
    <div className="photo">{profile.profileImage ? <img src={profile.profileImage} alt={profile.name} width="320" height="320" /> : <span aria-hidden="true">{initials}</span>}</div>
  </div>)
}
