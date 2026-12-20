import { useAppSettings } from "./useAppSettings"
import tamil from '../assets/lang/tamil.json'
import english from '../assets/lang/english.json'

export const useLanguage = (input) => {

    const {lang} = useAppSettings() 

    if(lang == "tamil")
        return tamil
    else
        return english

}