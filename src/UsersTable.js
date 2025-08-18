import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

const UsersTable = ({rows}) =>{
    return(
    <TableContainer component={Paper}>
        <Table>
            <TableHead>
               <TableRow >
                 <TableCell>ID</TableCell>
                 <TableCell>Name</TableCell>
                 <TableCell>Actions</TableCell>
               </TableRow>
            </TableHead>
            <TableBody>
                {
                  rows.length>0? rows.map(row =>(
                    <TableRow key={row.id} sx={{'&:last-child td,&:last-child th':{border:0}}}>
                     <TableCell component='th'>{row.id}</TableCell>
                     <TableCell component='th'>{row.name}</TableCell>
                     <TableCell>
                        <Button
                        sx={{margin: '0px 10px'}}
                        onclick={() => {}}
                        >
                                Delete
                        </Button>
                     </TableCell>
                    </TableRow>
                  )) :(
                    <TableRow  sx={{'&:last-child td,&:last-child th':{border:0}}}>
                       <TableCell component='th' scope="row">No Data</TableCell> 
                    </TableRow> 
                  )
                }
            </TableBody>
        </Table>

    </TableContainer>
    );
}
export default UsersTable;