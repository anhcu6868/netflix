import React, { useEffect, useRef, useState } from "react"
import "./TitleCards.css"
import cards_data from "../../assets/cards/Cards_data"
import { Link } from "react-router-dom"

const TitleCards = ({title, category}) => {
  const [ApiData, setApiData] = useState([])
  // cardsRef.current sẽ tham chiếu tới DOM node của phần tử bạn gán ref={cardsRef} (ở đây là .card-list).
  // Ref dùng để truy cập trực tiếp DOM (không gây re-render khi thay đổi .current).
  const cardsRef = useRef()
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0MjM2Yjc3ZmY5Njc4ZGYyMTUyY2ViZmZlMThhMDg4NiIsIm5iZiI6MTc2MzU0MjY5MC45NTYsInN1YiI6IjY5MWQ4NmEyNTJiNWU4YjVmZDJjOWNkOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.AkNeQ17_s5KkXqZovJp1IKGV4RVGcuWKTj8BdV7_i5U",
    },
  }

  // Xử lý sự kiện con lăn chuột
  const handleWheel = (event) => {
    // Ngăn hành vi mặc định của trình duyệt khi cuộn (thường là cuộn theo chiều dọc của trang).
    // Ở Chrome/Chromium, để preventDefault() có hiệu lực với wheel bạn phải đăng listener với 
    // { passive: false }
    // (sẽ nói bên dưới).
    /*
    event.deltaY:
    Là độ dịch chuyển theo trục Y do bánh xe chuột tạo (số dương khi cuộn xuống, âm khi cuộn lên).
    Có thể khác nhau giữa chuột/trackpad/thiết bị (độ lớn có thể khác nhau).
    cardsRef.current.scrollLeft += event.deltaY:
    Dùng deltaY (chuyển động dọc) để thay đổi scrollLeft (cuộn ngang) — tức biến chuyển động dọc của con lăn thành 
    cuộn ngang cho container.
    scrollLeft là vị trí cuộn ngang tính bằng px. Cộng vào sẽ di chuyển nội dung sang trái/phải tương ứng.
   */
    event.preventDefault()
    cardsRef.current.scrollLeft += event.deltaY
  }
  useEffect(() => {
    const cards = cardsRef.current
    fetch(
      `https://api.themoviedb.org/3/movie/${
        category ? category : "now_playing"
      }?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results))
      .catch((err) => console.error(err))
       cards.addEventListener("wheel", handleWheel)
   
  }, [])
  return (
    <div className="title-cards">
      <h2>{title || "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {ApiData.map((card) => (
          <Link to={`/player/${card.id}`} className="card" key={card.id}>
            <img
              src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path}
              alt=""
            />
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default TitleCards
