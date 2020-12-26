import React from 'react'
import { useTranslation } from 'react-i18next'

function WPPLogo() {
    const {t} = useTranslation()
    return (
        <label>
            <label style={{color: "#1098f7"}}> {t("prasn")}</label><label style={{color: "grey"}}>{t("patra")}</label>
        </label>
    )
}

export default WPPLogo
