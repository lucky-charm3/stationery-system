import {useNavigate} from 'react-router-dom';
import {EditSale,DynamicEditForm} from '../components/DynamicEditForm.jsx';
import {editConfig} from '../configs/editConfig.js';
import Modal from '../components/Modal.jsx';

export default function Edit({type})
{
    const navigate=useNavigate();

    if(type==='sale') return <EditSale/>

    const config=editConfig[type];

    if(!config) return <div>INVALID EDIT PATH</div>

    return(
<Modal title={config.title} onClose={navigate(-1)}>
<DynamicEditForm editConfig={config} type={type}/>
</Modal>
    )
}