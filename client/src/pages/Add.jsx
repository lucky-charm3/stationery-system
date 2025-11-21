import {useNavigate} from 'react-router-dom';
import {AddSale,DynamicAddForm} from '../components/DynamicAddForm.jsx';
import {addConfig} from '../configs/addConfig.js'
import Modal from '../components/Modal.jsx';

export default function Add({type})
{
    const navigate=useNavigate();

    const config=addConfig[type]

    if(!config) return <div>INVALID ADD PATH</div>

    if (type==='sale') return <AddSale/>

    return(
<Modal title='' onClose={navigate(-1)}>
<DynamicAddForm addConfig={config}/>
</Modal>
    )
}