import {useParams, useNavigate} from "react-router-dom"
import Header from "../components/Header"
import Button from "../components/Button"
import Editor from "../components/Editor"
import { useContext, useEffect, useState } from "react"
import { DiaryDispatchContext, DiaryStateContext } from "../App"

const Edit=()=>{

    const params = useParams()
    //usestate는 state 셍성, useContext는 props drilliing 피하기 위해 사용
    //useRef는 state하나 초기화 설정. useEffect는 언제 사용?
    const nav = useNavigate()
    const { onDelete, onUpdate } = useContext(DiaryDispatchContext)
    const data = useContext(DiaryStateContext)
    const [curDiaryItem, setCurDiaryItem] = useState();

    useEffect(()=>{const currentDiaryItem = data.find((item)=>String(item.id) === String(params.id))

        if (!currentDiaryItem) {
            window.alert("존재하지 않는 일기입니다.")
            nav("/",{replace:true})
        }

        setCurDiaryItem(currentDiaryItem)},[params.id, data])

    const onClickDelete = () => {
        if (
        window.confirm("일기를 정말 삭제할까요? 다시 복구되지 않아요!") //확인과 취소 버튼
        ) {
            //일기 삭제 로직
            onDelete(params.id)
            nav('/',{replace:true})
        }
    }

    const getCurrentDiaryItem = () => {
        const currentDiaryItem = data.find((item)=>String(item.id) === String(params.id))

        if (!currentDiaryItem) {
            window.alert("존재하지 않는 일기입니다.")
            nav("/",{replace:true})
        }

        return currentDiaryItem
    }

    const currentDiaryItem = getCurrentDiaryItem()
    console.log(currentDiaryItem)

    const onSubmit = (input)=>{
        if(
            window.confirm("일기를 정말 수정할까요?")
        ){
        onUpdate(params.id, input.createdDate.getTime(), input.emotionId, input.content)
        nav('/', {replace: true})
    }
}

    return <div>
        <Header title={"일기 수정하기"} 
        leftChild={<Button onClick={()=>nav(-1)} text={"<뒤로 가기"}/>} 
        rightChild={<Button 
        onClick={onClickDelete}
        text={"삭제하기"} type={"NEGATIVE"} />}/>

        <Editor initData={curDiaryItem} onSubmit={onSubmit} />

    </div>
}

export default Edit