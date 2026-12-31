;(() => {
  'use strict'
  // The dashboard has its own toolbar and verifies the user's access.
  if(window.top!==window.self)return
  const section=document.querySelector('#member > section')
  if(!section||section.querySelector('.staff-access'))return
  // Carry only the current page slug. Never forward query parameters, form
  // values, fragments or a user-supplied redirect destination to sign-in.
  const path=location.pathname.replace(/\/(?:index|consultation-confirmation)\.html$/,'/').replace(/\/$/,'')
  const suffix=path.length<=240&&/^(?:\/[a-z0-9-]+)+$/.test(path)?path:''
  const login='https://dashboard.amormedspa.com/login?next=home#'
  const group=document.createElement('div')
  group.className='staff-access'
  group.setAttribute('role','group')
  group.setAttribute('aria-labelledby','staff-heading')
  group.innerHTML=`
    <small id="staff-heading">Amor staff</small>
    <a class="staff-google" data-amor-staff-login target="_blank" rel="nofollow noopener noreferrer" aria-describedby="staff-purpose">
      <svg aria-hidden="true" viewBox="0 0 48 48" width="20" height="20">
        <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17Z"/>
        <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7A22 22 0 0 0 24 46Z"/>
        <path fill="#FBBC05" d="M11.69 28.18a13.24 13.24 0 0 1 0-8.36v-5.7H4.34a22 22 0 0 0 0 19.76Z"/>
        <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2A22 22 0 0 0 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07Z"/>
      </svg><span>Sign in with Google</span>
    </a>
    <p id="staff-purpose">Sign in to edit this page. Opens in a new tab.</p>
    <a class="staff-dashboard" target="_blank" rel="nofollow noopener noreferrer">
      Dashboard management
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14 4h6v6m0-6L9 15m1-10H4v15h15v-6"/></svg>
    </a>`
  group.querySelector('.staff-google').href=login+'photos/site-edit'+suffix
  group.querySelector('.staff-dashboard').href=login+'home'
  section.append(group)
})()
