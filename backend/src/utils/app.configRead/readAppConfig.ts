
import fs from "fs";
import path from "path";
import { AppConfig } from "./readAppConfigInterface";
import { fileURLToPath } from "url";
// ../../../app-config.json
const readAppConfig = ()=>{
    const filePath = path.join(__dirname, '../../../../app-config.json');
    const fileData = fs.readFileSync(filePath,'utf-8');
    return JSON.parse(fileData) as AppConfig;

}

export default readAppConfig;