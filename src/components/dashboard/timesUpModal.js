import { useContext, useState } from 'react';
import { MathContext } from '../../context/mathContext';
import Modal from 'react-modal';
import { useNavigate } from 'react-router-dom';


export default function TimesUp() {
    const { remTime, setRemTime, accomplishmentPaths, score, totalScore, setTotalScore } = useContext(MathContext);
    const navigate = useNavigate();



    const customStyle = {
        content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            bottom: 'auto',
            marginRight: '-50%',
            transform: 'translate(-50%,-50%)',
            width: '50%',
            height: '50%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#F87000',
            borderRadius: '0.5rem',
            padding: '2rem',


        }
    }

    const close = () => {
        setRemTime(false)
        if (score >= Math.floor(totalScore / 2)) {
            navigate(`/${accomplishmentPaths['good']}`)
        } else {
            navigate(`/${accomplishmentPaths['bad']}`)
        }
    }

    return (

        <Modal
            isOpen={remTime}
            onRequestClose={close}
            style={customStyle}>

            <p className="text-9xl ">😅</p>
            <p className="font-bold text-4xl mt-10 text-red-600">TIME IS UP!!</p>
            <button className="text-xl font-semibold hover:text-orange-300" onClick={close}>See your score</button>
        </Modal>


    )
}