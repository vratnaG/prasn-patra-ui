import React, { useState } from 'react'
import { useParams } from 'react-router-dom/cjs/react-router-dom.min';
import QuizDetailPage from '../components/discover/QuizDetailPage';
function PrasnPatraDetail() {

    let { ppId } = useParams();

    return (
        <div id="home_tab_panel">            
            <QuizDetailPage
            ppId={ppId}
            />
        </div>
    )
}

export default PrasnPatraDetail
