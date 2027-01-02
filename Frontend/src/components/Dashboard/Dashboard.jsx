import { useEffect } from "react"
import axiosInstance from "../../axiosInstance"

const Dashboard = () => {

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get('/protected-view/')
      } catch (error) {
        console.log('Error in fetching : ', error)
      }
    }
    fetchData()
  }, [])

  return (
    <>
      Dashboard
    </>
  )
}

export default Dashboard