import React, {useState, useEffect} from "react";

function App() {
   // Promise - Understanding and Implementing
  const [msg, setMsg]= useState();
  const [data, setData] = useState(null)
 
  
  useEffect(() => {
    const myPromise = new Promise((resolve, reject) => {
      let a = 1 + 5;
      if(a==2) {
          resolve("Success")
      } else {
          reject("Failed")
      }
    })
    myPromise.then((message) => {
        console.log(message);
        setMsg(message);
    }).catch((error) => {
        console.log(error);
        setMsg(error)
    })



    const fetchData = async () => {
        try {
          const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
          if(response.ok) {
            const result = await response.json()
            setData(result);
            console.log('Fetched data:', result);
          } else {
            throw new Error (`HTTP error! status: ${response.status}`)
          }
        } catch (e) {
          console.log('Fetched data:', e)
        }
    }
    fetchData();
  }, []) //empty dependency array confirms that my function run once.
  
  return (
    <>
      {msg}

      {
        
      }

    </>
  );
}

export default App;