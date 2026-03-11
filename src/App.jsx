import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [count, setCount] = useState(0); /* ค่าเริ่มต้นคือ 0 */
  const [message, setMessage] = useState(""); /* ค่าเริ่มต้นคือค่าว่าง */
  //ทำงานครั้งแรกเท่านั้น

  useEffect(() => {
    /* อัปเดตค่านะตอนนั้น */
    console.log(
      "Component mounted!",
    ); /* เหมือนเป็นคำสั่งแจ้งเตือนที่จะเห็นใน console เหมือน print*/
  }, []); /* [] เป็นการแสดงแค่ครั้งเดียว ตอนเริ่มทำงาน เหมือนหน้าดาวโหลดเข้าแอป */
  //ทำงานทุกครั้งที่ count เปลี่ยน
  useEffect(() => {
    console.log("📊 Count เปลี่ยนเป็น: ${count}");
  }, [count]); /* [count] เปลี่ยนแค่เฉพาะค่า count */
  //ทำงานเมื่อ message เปลี่ยน
  useEffect(
    () => {
      const timer = setTimeout(() => {
        /* count นับจำนวน */
        console.log(
          "💬 Message: ${message}",
        ); /* แสดงข้อความเมื่อเวลาหมด 2000ms = 2s*/
      }, 2000);
      return () => clearTimeout(timer); /* ยกเลิกการนับเวลาของเก่าทิ้ง */
    },
    { message },
  );
  return (
    <div style={{ padding: "20px" }}>
      <h1>🎯 useEffect Examples</h1>
      <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </div>
      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="พิมพ์ข้อความ"
        />
        <p>Message: {message}</p>
      </div>
      <p style={{ color: "#999", fontSize: "12px" }}>
        ดูที่ Console (F12) เพื่อเห็น logs
      </p>
      <PostByUser />
      <UserList />
    </div>
  );
}
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch");
        }

        const data = await response.json();
        setUsers(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []); // ⚠️ [] (dependency ว่าง) = ทำงาน 1 ครั้ง

  if (loading) return <p>⏳ Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>👥 Users ({users.length})</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PostByUser() {
  const [userId, setUserId] = useState(1);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
      );
      const data = await response.json();
      setPosts(data);
      setLoading(false);
    }

    fetchPosts();
  }, [userId]); // ⚠️ userId เปลี่ยน ทำงานเลย
  return (
    <div style={{ padding: "20px" }}>
      <div>
        <label>
          Select User:
          <select value={userId} onChange={(e) => setUserId(e.target.value)}>
            {[1, 2, 3, 4, 5].map((id) => (
              <option key={id} value={id}>
                User {id}
              </option>
            ))}
          </select>
        </label>
      </div>
      {loading && <p>⏳ Loading posts...</p>}

      <h3>📝 Posts by User {userId}</h3>
      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            margin: "10px 0",
            borderRadius: "4px",
          }}
        >
          <h4>{post.title}</h4>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}
function Timer() {
  const [time, useTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return; // ถ้าไม่ run ไม่ต้อง set timer
    const timer = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    // Cleanup: ปลดปล่อย timer เมื่อ component unmount หรือ isRunning เปลี่ยน
    return () => {
      console.log("🧹 Cleanup timer");
      clearInterval(time);
    };
  }, [isRunning]);
  return (
    <div style={{ padding: "20px" }}>
      <h2>⏱️ Timer: {time}s</h2>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Stop" : "Start"}
      </button>
    </div>
  );
}

function WindowSize() {
  const [width, setWidth] = useState(window.innerWidth);

  //3.2
}
