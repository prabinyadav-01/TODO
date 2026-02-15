import React from 'react'

const layout = ({children}:{children:React.ReactNode}) => {
    const isuserlogined=true; //dummy condition

    if (!isuserlogined) {
        return (
            <div className="min-h-screen bg-gray-100">Please log in to access the dashboard.</div>
        );
    }

  return (
    <div className="min-h-screen bg-gray-100"> {children}</div>
  )
}

export default layout