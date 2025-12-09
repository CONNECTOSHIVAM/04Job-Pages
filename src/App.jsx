import React from 'react'
import Card from './components/Card'

const App = () => {

  const jobs = [
    {
      id: 1,
      rate: '$120/hr',
      titleTop: 'Senior UI Developer',
      titleBottom: 'Senior Backend Engineer',
      logo: 'https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?semt=ais_hybrid&w=740&q=80' // Google[web:26]
    },
    {
      id: 2,
      rate: '$95/hr',
      titleTop: 'Frontend React Developer',
      titleBottom: 'Frontend Engineer',
      logo: 'https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/technology/openai-wi0oregrfui0s0fg1v899.png/openai-0fcdwnou9mjkm8ygsz64zp.png?_a=DATAg1fmZAA0' // Microsoft[web:30]
    },
    {
      id: 3,
      rate: '$110/hr',
      titleTop: 'Senior Node.js Developer',
      titleBottom: 'Backend Node Engineer',
      logo: 'https://images.seeklogo.com/logo-png/27/2/google-logo-png_seeklogo-273191.png' // Amazon[web:28]
    },
    {
      id: 4,
      rate: '$105/hr',
      titleTop: 'Full Stack Engineer',
      titleBottom: 'MERN Stack Developer',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Netflix_icon.svg/2048px-Netflix_icon.svg.png' // Meta/Facebook[web:36]
    },
    {
      id: 5,
      rate: '$130/hr',
      titleTop: 'Lead UI/UX Engineer',
      titleBottom: 'Product Designer',
      logo: 'https://i.pinimg.com/474x/ff/b3/33/ffb33353623e23f0cc6dd314b7fb8903.jpg' // Tesla[web:27]
    },
    {
      id: 6,
      rate: '$90/hr',
      titleTop: 'Junior Frontend Developer',
      titleBottom: 'React JS Developer',
      logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRZJkzWaOKawF1LnbqqRHdzfZ9U2wk93ZLgA&s' // Netflix[web:36]
    },
    {
      id: 7,
      rate: '$145/hr',
      titleTop: 'Principal Software Engineer',
      titleBottom: 'Senior Platform Engineer',
      logo: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxEQEhUQERMRFhETFRgWEhUVFRUXFxcXFRMWFhYYFhgZICkgGhonHhYVITIhJSorLi4uGB8zODUtNygtLi0BCgoKBQUFDgUFDisZExkrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrK//AABEIAOEA4QMBIgACEQEDEQH/xAAcAAEAAgIDAQAAAAAAAAAAAAAABgcBBQIECAP/xABEEAABAwIEBAMEAw4FBQEAAAABAAIDBBEFEiExBgdBURMiYRQycYEjUpEIFSQzNUJicnOhsbPB8ENTdIKSNFSitNEl/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AKNREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERARFmyDCLNlhAREQEREBERAREQEREBERAREQEREBERAREQEREBZsjRdbzhnhOrxF+SmjzAe/ITaNlxfzP2B9N0GkDVsMKwGqq9KeCWWxsSxhLQbXs52w+ZV04fwDhGDxioxGWOV/QzD6O9tRFALmQ2PXNsCA1azGOdjWfR0FKAxoAa+Y5RoLaQx6NtsPOfgEEVoOUOKS6vZFF+0kF//ABBW6p+R1UdH1ULe9mud/ULXM424hrnBsHjajQU8OX4kEDX7V36HDuLZdpK5lv8AMmEf2ZyEH0qORtSPcqoXfFjm/wBStPW8ncTjF2CCX0ZJr9jgP4rbVmF8XRC5krH3/wAuobIfmGuNlr5OLeJKEjx/adibTw5xbYkkhBDsX4ZraS5qKeaNotdxYSy52GceW/zWqyq4ME53PFm1lM1zdM0kDsrgOp8N92uPoC1b2XhfA8djMlE5kMwbr4DQxzN7CanNgRc6uba9tHEBBQKwpPxhwNWYY76ZuaEnyTMuWOF7C/1HbaFRotQcUREBERAREQEREBERAREQEREBERAXJoWGhTnlbwS7EpzJJcUkBb4x+u4+7E3pc7nsPiLh3+W/LKSvDampvHSE+UbPlt27M/S+xS3i/mPTYYz2HC44jIw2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' // Adobe[web:27]
    },
    {
      id: 8,
      rate: '$100/hr',
      titleTop: 'Mobile App Developer',
      titleBottom: 'React Native Engineer',
      logo: 'https://cdn.mos.cms.futurecdn.net/qAekZADcsVkzrAfTehB7T3.jpg' // Uber[web:36]
    },
    {
      id: 9,
      rate: '$115/hr',
      titleTop: 'DevOps Engineer',
      titleBottom: 'Cloud Infrastructure Engineer',
      logo: 'https://play-lh.googleusercontent.com/Zqv3j3gWCWrxuHW1VkRKNWso3beRsrwPCj58kG_Ile6iGGSf1YfkPYhKExXKY7_L0lU=w240-h480-rw' // Docker[web:27]
    },
    {
      id: 10,
      rate: '$125/hr',
      titleTop: 'Data Engineer',
      titleBottom: 'Senior Data Engineer',
      logo: 'https://i.tracxn.com/logo/company/aimerz_ai_4766ed82-ae38-40e2-8cee-0bacef70c217' // IBM[web:27]
    }
  ]


  return (
    <div className='parent'>
      {jobs.map(function (elem) {
        return <Card rates={elem.rate} role={elem.titleTop} title={elem.titleBottom} logo={elem.logo} />
      })}

    </div>
  )
}

export default App
