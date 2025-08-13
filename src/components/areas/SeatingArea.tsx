import { TableTypeExtended } from "@/types/TableTypeExtended";
import { Box, CSSProperties} from "@mui/material";
import TableItem from "../elements/TableItem";

    type Props = {
        tables?:TableTypeExtended[]
        setSelectedTableFn:(table: TableTypeExtended | null)=>void
        draggable: boolean,
        onPositionChange?:(id:number,x:number,y:number) => void
    }

const SeatingsArea:React.FC<Props> = ({tables,setSelectedTableFn,onPositionChange}) => {

    const styleArea:CSSProperties = {
                        position: 'relative',
                        width: 600,
                        height: 400,
                        border: '1px solid #ccc',
                        backgroundColor: '#f5f5f5',
                    }


    return <Box>
                <Box sx={styleArea}>
                        {tables ? tables.map((table) => (<TableItem key={table.id} table={table} setSelected={setSelectedTableFn} onPositionChange={onPositionChange}></TableItem>)) : null}
                </Box>
            </Box>
}

export default SeatingsArea