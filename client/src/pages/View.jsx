import {useNavigate} from 'react-router-dom';
import {DynamicView,SaleView} from '../components/DynamicView.jsx';
import {viewConfig} from '../configs/viewConfig.js'
import Modal from '../components/Modal.jsx';

export default function View({type})
{
    const navigate=useNavigate();

    if(type==='sale') return <SaleView/>

    const config=viewConfig[type];

    if(!config) return <div>INVALID VIEW PATH</div>

    return(
<Modal title={config.title} onClose={navigate(-1)}>
<DynamicView viewConfig={config}/>
</Modal>
    )
}