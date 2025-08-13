'use client';
import { TableTypeExtended } from "@/types/TableTypeExtended"
import { Box, CSSProperties } from "@mui/material";
import { ReservationStatus } from "@prisma/client";
import React, { useCallback } from "react";
import { useDrag} from "react-dnd";


const getColorByStatus = (status: ReservationStatus|undefined) => {
        switch (status) {

        case "BOOKED":
            return "orange";
        case "SEATED":
            return "red";
        default:
            return "gray";
        }
};

type Props = {
    table:TableTypeExtended,
    setSelected:(table: TableTypeExtended) => void,
    onPositionChange?: (id: number, x: number, y: number) => void;
}

const TableItem:React.FC<Props> = ({table,setSelected, onPositionChange}) => {

    const [{ }, dragRef] = useDrag(
        () => ({
            type: "TABLE", 
            item: { id: table.id, x: table.x, y: table.y },
            end: (item, monitor) => {
                if (item && monitor.getDifferenceFromInitialOffset()) {
                    const diff = monitor.getDifferenceFromInitialOffset()!;
                    const newX = (table.x ?? 0) + Math.round(diff.x / 70);
                    const newY = (table.y ?? 0) + Math.round(diff.y / 70);

                    if (onPositionChange) {
                        onPositionChange(item.id, newX, newY);
                    }
                }
            },
            collect: (monitor) => ({
                isDragging: monitor.isDragging(),
            })
        }),
        [table.x, table.y, onPositionChange]
    ); 

const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      dragRef(node);
    },
    [dragRef]
  );

    const tableStyle:CSSProperties = {  position: 'absolute',
                                        left: (table.x ?? 0) * 70 + table.capacity * 5,
                                        top: (table.y ?? 0) * 70 + table.capacity * 5,
                                        width: 60 + table.capacity * 5,
                                        height: 60 + table.capacity * 5,
                                        backgroundColor: getColorByStatus(table.reservation?.status),
                                        borderRadius: 2,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        cursor: 'pointer',
                                        userSelect: 'none',
                                        fontWeight: 'bold',
                                        boxShadow: '0 0 5px rgba(0,0,0,0.3)',
                                        transition: 'transform 0.2s',
                                         '&:hover': { transform: 'scale(1.1)' },
                                    }


    return <Box ref={setRefs} onClick={() => setSelected(table)} sx={tableStyle} component="div">
                {table.name}
           </Box>

}

export default TableItem;