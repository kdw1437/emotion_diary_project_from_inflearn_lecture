import { getEmotionImage } from "../util/get-emotion-image";
import Button from "./Button"
import "./DiaryItem.css"
import { useNavigate } from "react-router-dom";

const DiaryItem = ({id, emotionId, createdDate, content}) => {
    //navigate 함수. useNavigate. 함수 설정하고, 클릭으로 해당하는 url로 이동이 가능하다.
    const nav = useNavigate();


    return <div className="DiaryItem">
        <div 
        onClick={()=>nav(`/diary/${id}`)}
        className={`img_section img_section_${emotionId}`}>
            <img src={getEmotionImage(emotionId)} />
        </div>
        <div 
        onClick={()=>nav(`/diary/${id}`)}
        className="info_section">
            <div className="created_date">
                {new Date(createdDate).toLocaleDateString()}
            </div>
            <div className="content">
                {content}
            </div>
        </div>
        <div className="button_section">
            <Button
             onClick={()=>nav(`/edit/${id}`)}
             text={"수정하기"}/>
        </div>
    </div>
}

export default DiaryItem;