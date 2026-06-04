import React, { useState } from 'react'

const sampleData = [
  {
    "id": 1,
    "category": "General",
    "question": "What services does NovaTech Solutions provide?",
    "answer": "We offer web development, mobile app development, UI/UX design, cloud solutions, and ongoing technical support for businesses of all sizes." 
  },
  {
    "id": 2,
    "category": "General",
    "question": "Where is your company located?",
    "answer": "Our team operates remotely and serves clients worldwide, with project coordination available across multiple time zones." 
  },
  {
    "id": 3,
    "category": "Services",
    "question": "Do you create custom websites?",
    "answer": "Yes. Every website is designed and developed based on the client's specific requirements, goals, and branding guidelines." 
  },
  {
    "id": 4,
    "category": "Services",
    "question": "Can you redesign an existing website?",
    "answer": "Absolutely. We can improve the design, performance, accessibility, and user experience of your current website." 
  },
  {
    "id": 5,
    "category": "Pricing",
    "question": "How much does a website project cost?",
    "answer": "Project costs vary depending on complexity, features, integrations, and timelines. A custom quote will be provided after requirement analysis." 
  },
  {
    "id": 6,
    "category": "Pricing",
    "question": "Do you require an advance payment?",
    "answer": "Yes. Most projects require an initial deposit before development begins, with remaining payments scheduled across project milestones." 
  },
  {
    "id": 7,
    "category": "Support",
    "question": "Do you provide maintenance after project completion?",
    "answer": "Yes. We offer maintenance and support packages to ensure your website or application remains secure and up to date." 
},
  {
    "id": 8,
    "category": "Support",
    "question": "How can I contact your support team?",
    "answer": "You can reach our support team through email, phone, or our website contact form during business hours." 
}
]



function App() {
  const [input,setInput] = useState("")
  const [data,setData] = useState(sampleData)
  const [showId,setShowId] = useState(null)


  const filterdData = data.filter((item)=>{
    return item.question.toLowerCase().includes(input.toLowerCase())
  })

  function handleShow(id){
      setShowId(prev=>prev == id ? null:id)
  }
  return (
    <div className='bg-linear-to-b from-blue-200 to bg-green-200 min-h-screen' >
      <div className='flex items-center justify-around py-3 shadow-lg'>
        <h1 className='text-2xl font-bold'>FAQ</h1>
        <input type="text" 
        onChange={(e)=>setInput(e.target.value)}
        value={input}
        className='border rounded-lg px-2 py-1'
        placeholder='search...'
         />

      </div>

      <div className='w-2/3 m-auto '>
        {filterdData.map((dt)=>(
          <div >
            <div onClick={()=>handleShow(dt.id)} className='bg-white mt-3 max-w-[50%] rounded-2xl p-2 mx-auto'>{dt.question}</div>
            {showId == dt.id && 
            <div className='bg-black rounded-2xl
             text-white px-1 py-1 max-w-[50%] mx-auto mt-2 '>{dt.answer}</div>
            }
          </div>
         
        ))}
      </div>

    </div>
  )
}

export default App