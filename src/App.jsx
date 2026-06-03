import React, { useState } from 'react'

const sampleData = [
  {
    "id": 1,
    "category": "General",
    "question": "What services does NovaTech Solutions provide?",
    "answer": "We offer web development, mobile app development, UI/UX design, cloud "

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
  const [input, setInput] = useState("")
  const [data] = useState(sampleData)
  const [selectedId, setSelectedId] = useState(null)

  function handleShow(id) {
    setSelectedId(prev => (prev === id ? null : id))
  }

  const filteredData = data.filter(item =>
    item.question.toLowerCase().includes(input.toLowerCase()) 
    
  )

  return (
    <div className='bg-pink-200 w-full '>
      <div className='flex justify-between '>
        <h1 className='font-bold text-4xl ms-10   md:flex justify-between'>FAQ</h1>
        <input 
          placeholder='search..'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          name='input'
          className='border rounded px-2 py-1 md:m-1'
        />
      </div>
      <div className='m-20 '>
        {filteredData.map(dt => (
          <div key={dt.id} className='mb-4'>
            <div
              onClick={() => handleShow(dt.id)}
              className='bg-white mt-5 p-5 rounded-lg cursor-pointer transition'
            >
              {dt.question}
            </div>
            {selectedId === dt.id && (
              <div className='bg-white p-5 rounded-sm border border-t-0 shadow-sm'>
                <p className='text-gray-700'>{dt.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App