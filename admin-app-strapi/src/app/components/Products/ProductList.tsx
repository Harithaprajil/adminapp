'use client';
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store/store";

import {
  Container,
  Typography,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";

import {
  fetchProducts,
  fetchCategories,
  deleteProduct,
  setPage,
  setRowsPerPage,
  openCategoryDialog,
  closeCategoryDialog,
  setCategoryName,
  setEditCategoryId,
  addOrUpdateCategory,
  deleteCategory,
} from "../../products/productSlice";

const ProductsList: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const {
    products,
    page,
    rowsPerPage,
    totalProducts,
    loading,
    categories,
    openCategoryDialog: isCategoryDialogOpen,
    categoryName,
    editCategoryId,
    error,
  } = useSelector((state: RootState) => state.products);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{ id: number; title: string } | null>(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [page, rowsPerPage, dispatch]);

  const handleOpenConfirm = (product: { id: number; title: string }) => {
    setSelectedProduct(product);
    setConfirmOpen(true);
  };

  const handleCloseConfirm = () => {
    setConfirmOpen(false);
    setSelectedProduct(null);
  };

  const handleConfirmDelete = () => {
    if (selectedProduct) {
      dispatch(deleteProduct(selectedProduct.id));
    }
    handleCloseConfirm();
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    dispatch(setPage(newPage));
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setRowsPerPage(parseInt(event.target.value, 10)));
  };

  const handleOpenCategoryDialog = () => {
    dispatch(fetchCategories());
    dispatch(openCategoryDialog());
  };

  const handleCloseCategoryDialog = () => {
    dispatch(closeCategoryDialog());
  };

  const handleSubmitCategory = () => {
    if (!categoryName.trim()) return;
    dispatch(addOrUpdateCategory());
  };

  const handleDeleteCategory = (id: number) => {
    dispatch(deleteCategory(id));
  };

  const handleEditCategory = (id: number, name: string) => {
    dispatch(setEditCategoryId(id));
    dispatch(setCategoryName(name));
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>
      <Button variant="contained" color="primary" onClick={() => router.push("/products/add")}>
        Add Product
      </Button>
      <Button
        variant="contained"
        color="secondary"
        onClick={handleOpenCategoryDialog}
        style={{ marginLeft: "10px" }}
      >
        Manage Categories
      </Button>

      {loading ? (
        <CircularProgress sx={{ display: "block", margin: "20px auto" }} />
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((product: any) => (
                <TableRow key={product.documentId}>
                  <TableCell>{product.identificationnumber}</TableCell>
                  <TableCell>{product.title}</TableCell>
                  <TableCell>${product.price}</TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => router.push(`/products/edit/${product.documentId}`)}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      color="secondary"
                      onClick={() => handleOpenConfirm({ id: product.documentId, title: product.title })}
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <TablePagination
            component="div"
            count={totalProducts}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </>
      )}

      {/* Category Management Dialog */}
      <Dialog open={isCategoryDialogOpen} onClose={handleCloseCategoryDialog} fullWidth maxWidth="sm">
        <DialogTitle>Manage Categories</DialogTitle>
        <DialogContent>
          {loading ? (
            <CircularProgress />
          ) : (
            <List>
              {categories.map((category: any) => (
                <ListItem
                  key={category.id}
                  secondaryAction={
                    <>
                      <IconButton
                        size="small"
                        onClick={() => handleEditCategory(category.id, category.name)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton size="small" onClick={() => handleDeleteCategory(category.id)}>
                        <Delete />
                      </IconButton>
                    </>
                  }
                >
                  <ListItemText primary={category.category} />
                </ListItem>
              ))}
            </List>
          )}
          <TextField
            fullWidth
            label="Category Name"
            value={categoryName}
            onChange={(e) => dispatch(setCategoryName(e.target.value))}
            margin="dense"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseCategoryDialog}>Cancel</Button>
          <Button onClick={handleSubmitCategory} variant="contained">
            {editCategoryId !== null ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Product Confirmation Dialog */}
      <Dialog open={confirmOpen} onClose={handleCloseConfirm}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          Are you sure you want to delete{" "}
          <strong>{selectedProduct?.title}</strong>?
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseConfirm} variant="outlined">
            Cancel
          </Button>
          <Button onClick={handleConfirmDelete} variant="contained" color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ProductsList;
