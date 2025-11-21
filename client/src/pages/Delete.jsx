import {useNavigate} from 'react-router-dom';
import {deleteConfig} from '../configs/deleteConfig.js'
import { FaExclamationTriangle } from "react-icons/fa";
import DynamicDelete from '../components/DynamicDelete.jsx'
import Modal from '../components/Modal.jsx';

export default function Delete({type})
{
    const navigate=useNavigate();

    const config=deleteConfig[type];

    return(
<Modal title={config.title} onClose={navigate(-1)}>
<DynamicDelete deleteConfig={config}/>
</Modal>
    )
}