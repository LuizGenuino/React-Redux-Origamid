import styles from './FeedPhotoItem.module.css'
import Image from '../../helpers/Image'
import { useDispatch } from 'react-redux'
import { openModal } from '../../store/ui'
import { fetchPhoto } from '../../store/photo'


const FeedPhotoItem = ({ photo }) => {

    const dispatch = useDispatch()

    function handleClick(){
        dispatch(openModal())
        dispatch(fetchPhoto(photo.id))
    }

    return (
        <li className={styles.photo} onClick={handleClick}>
            <Image src={photo.src} alt={photo.title} />
            <span className={styles.span}>{photo.acessos}</span>
        </li>
    )
}

export default FeedPhotoItem