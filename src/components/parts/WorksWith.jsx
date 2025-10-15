import React from 'react'

const WorksWith = () => {
    const companyLogos =[
        "https://cdn.sanity.io/images/7v5pteue/production/346b213a3fc331307266b7b59c701de0789e98a2-288x90.png?w=288&h=90&auto=format",
        "https://cdn.sanity.io/images/7v5pteue/production/7fc5c140081555c58cb52fac4474fe93bdb25f19-288x90.png?w=288&h=90&auto=format",
        "https://cdn.sanity.io/images/7v5pteue/production/9e2b9e825d19e9f88db5cdab9ed32ecc0433220f-288x90.png?w=288&h=90&auto=format",
        "https://cdn.sanity.io/images/7v5pteue/production/85a0710d54c2f1be6be9126cab3f294389eb1335-1134x794.png?w=1134&h=794&auto=format",
        "https://cdn.sanity.io/images/7v5pteue/production/006f1d406d768d5120b83862c0c3cc0edad6a89c-288x90.png?w=288&h=90&auto=format",
    ]
  return (
    <div className=''>
        <div className='flex flex-col justify-center items-center mt-6'>
         <h2 className='text-4xl font-bold'>Works seamlessly with</h2>
         <div className='flex  justify-center items-center'>
            {companyLogos.map((logo, index) => (
                <img key={index} src={logo} alt={`Company logo ${index}`} className='m-2 w-52 ' />
            ))}
         </div>
        </div>
         
    </div>
  )
}

export default WorksWith