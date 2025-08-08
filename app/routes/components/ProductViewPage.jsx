import { useLoaderData } from "@remix-run/react";
import React, { useRef, useState, useCallback, useEffect } from 'react'; // Make sure to import useRef if not already imported
import '../style/custom.css';
import {
    Layout,
    Text,
    Card,
    Button,
    TextField,
    Checkbox,
    Select,
    Icon
} from "@shopify/polaris";
import {
    ChevronRightMinor,
    ChevronLeftMinor
} from '@shopify/polaris-icons';
import { useData } from "../DataContext";
import {
    customThumbnailImage, customThumbnailImageCover, loadMoreCover, loadProductCover, loadProductTitle,
    mainProductDiv, proTitle, prodcutSectionTitle, productCardCover, productFilter, productImage, productImageCover,
    productInnerSection, productPaginationIcon, productSectionBtn, productSectionTxt, productTitle,
    productTitleTagSelectAll, productView, productViewCover, recentAdded, recentAddedProductCover,
    selectAllPaginate, thumbnail, thumbnailCheckboxDiv, thumbnailInnerDiv, vendorSelection
} from "../style/Common_Style";
export const loader = async ({ admin }) => {

    const response = await admin.graphql(`
  {
    products(first: 20, reverse: true) {
      edges {
        node {
          id
          title
          handle
          status
          vendor
          featuredImage {
            id
            url
            height
            width
            altText
          }
          images(first: 15) { # Adjust the 'first' parameter as needed
            edges {
              node {
                id
                url
                height
                width
                altText
              }
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                # price {
                #   amount
                #   currencyCode
                # }
                barcode
                createdAt
                image {
                  originalSrc
                  id
                  url
                  height
                  width
                  altText
                }
              }
            }
          }
        }
      }
    }
  }
`);
    const {
        data: {
            products: { edges },
        },
    } = await response.json();

    return edges;
};


const ProductCardView = () => {
    const { setNewData, lastSelectedImage } = useData();
    /* ---------- */
    const { edges } = useLoaderData();
    const [products, setProducts] = useState(edges);                // Default Product array
    const [loadProducts, setLoadProducts] = useState([]);           // Set Prodcut array for load more

    // Set title
    const [title, setTitle] = useState('');
    const [selected, setSelected] = useState('all');
    const handleSelectChange = useCallback(
        (value) => setSelected(value),
        [setSelected],
    );

    // Use a set to keep track of unique values
    const uniqueVendors = new Set();
    const options = products.reduce((uniqueOptions, product) => {
        const vendor = product.node.vendor;
        // Check if the vendor is unique before adding to options
        if (!uniqueVendors.has(vendor)) {
            uniqueVendors.add(vendor);
            uniqueOptions.push({
                label: vendor, // You may need to adjust this based on the actual structure of your data
                value: vendor,
            });
        }
        return uniqueOptions;
    }, []);
    options.unshift({ label: "All", value: "all" });
    /**
     * Search Filter
    */
    const handleSearch = (value) => {
        setTitle(value);
    };


    /* ------------ */
    const [activeChecked, setActiveChecked] = useState(true);
    const [archivedChecked, setArchivedChecked] = useState(true);
    const [draftChecked, setDraftChecked] = useState(false);
    const handleActive = () => {
        if (activeChecked === true) {
            setActiveChecked(false)
        } else {
            setActiveChecked(true)
        }
    }
    const handleArchive = () => {
        if (archivedChecked === true) {
            setArchivedChecked(false)
        } else {
            setArchivedChecked(true)
        }
    }
    const handleDraft = () => {
        if (draftChecked === true) {
            setDraftChecked(false)
        } else {
            setDraftChecked(true)
        }
    }
    const handleFilter = () => {

        const filteredData = edges.filter((item) => {
            const titleMatches = item.node.title.toLowerCase().includes(title.toLowerCase());
            const vendorMatches = selected === 'all' || item.node.vendor === selected;
            const statusMatches = !activeChecked && !archivedChecked && !draftChecked ? true : (
                (activeChecked && item.node.status === 'ACTIVE') ||
                (archivedChecked && item.node.status === 'ARCHIVED') ||
                (draftChecked && item.node.status === 'DRAFT')
            );

            return titleMatches && statusMatches && vendorMatches;
        });
        applyFilters(filteredData);
    };

    const [visibleCount, setVisibleCount] = useState(5);
    const applyFilters = (filteredData) => {
        setProducts(filteredData);
        if (activeChecked) {
            setProducts(filteredData);
            // setLoadProducts(filteredData)
            setVisibleCount(filteredData.length);
        } else if (!activeChecked && !archivedChecked && !draftChecked) {
            // If no status filter is selected, display the first 5 records
            setVisibleCount(5);
            setLoadProducts(filteredData.slice(0, 5));
        } else {
            // If a status filter is selected, display all matching records
            setVisibleCount(filteredData.length);
            setLoadProducts(filteredData.slice(0, filteredData.length));
        }

    };

    useEffect(() => {
        const displayedProducts = products.slice(0, visibleCount);
        setLoadProducts(displayedProducts);

        // setLoadProducts(displayedProducts);
    }, [visibleCount, products]);




    const loadMore = () => {
        setVisibleCount((prevCount) => prevCount + 5);
    };

    const CustomThumbnail = ({ id, index, source, size, alt, checkedIds, onChange, visibleCountPage }) => {
        return (
            // <div style={{ position: 'relative', display: 'inline-block' }}>
            //     {index < visibleCountPage[id] && (
            //         <img src={source} alt={alt} style={{ width: size === 'large' ? '100%' : '50%', height: 'auto', border: '2px solid #ddd', borderRadius: '12px', display: 'block' }} />
            //     )}
            // </div>
            <div className="custom-thubnail-image-cover" style={customThumbnailImageCover}>
                <img className="custom-thumbnail-image" src={source} alt={alt} style={customThumbnailImage} />
            </div>
        );
    };

    /* Code for thumbnails checkboxes */
    const [checkedIds, setCheckedIds] = useState([]);
    const [selectedData, setSelectedData] = useState([]);   // For Set selected thumbnail image data

    // setNewData(selectedData);
    useEffect(() => {
        setNewData(selectedData);
         // If selectedData is empty or null, clear the checkedIds state
         if (!selectedData || selectedData.length === 0) {
            setCheckedIds([]);
        }
    }, [selectedData, setNewData]);

    useEffect(() => {
        if (lastSelectedImage) {
            setSelectedData(lastSelectedImage)
            // setNewData(lastSelectedImage)
        }
        // },[setSelectedData, setNewData, lastSelectedImage])
    }, [lastSelectedImage])
    /* ------------------------------ */

    /*------------- New Code ----------------- */
    const handleCheckboxChange = (productId, id, imageData) => {
        const isSelected = selectedData.some((data) => data.id === id && data.productId === productId);

        if (isSelected) {
            // If selected, remove it from the selectedData array
            setSelectedData(selectedData.filter((data) => !(data.id === id && data.productId === productId)));
        } else {
            // If not selected, add it to the selectedData array
            setSelectedData([...selectedData, { ...imageData, productId }]);
        }


        // Toggle the checkbox state for the given id
        if (checkedIds.includes(id)) {
            setCheckedIds(checkedIds.filter((checkedId) => checkedId !== id));
        } else {
            setCheckedIds([...checkedIds, id]);
        }
    };

    /*---------------------------------------- */

    const handleSelectAll = (product) => {
        const allImageIds = product.node.images?.edges.map((image) => image.node.id) || [];
        const areAllSelected = allImageIds.every((id) => checkedIds.includes(id));

        if (areAllSelected) {
            // Deselect all images
            const newCheckedIds = checkedIds.filter((id) => !allImageIds.includes(id));
            // const newSelectedData = selectedData.filter((data) => !allImageIds.includes(data.id));
            const newSelectedData = selectedData.filter((data) => !allImageIds.includes(data.id) || data.productId !== product.node.id);
            setCheckedIds(newCheckedIds);
            setSelectedData(newSelectedData);
        } else {
            // Select all images
            const newCheckedIds = [...new Set([...checkedIds, ...allImageIds])]; // Use Set to remove duplicates
            const selectedImages = product.node.images?.edges.map((image) => ({
                id: image.node.id,
                productId: product.node.id,
                url: image.node?.url,
                height: image.node.height,
                altText: image.node.altText,
                width: image.node.width,
            })) || [];

            const newSelectedData = selectedData.filter(
                (data) => !allImageIds.includes(data.id) || data.productId !== product.node.id
            ).concat(selectedImages);

            setCheckedIds(newCheckedIds);
            setSelectedData(newSelectedData);
        }
    };

    const imageScrollRef = useRef({});
    const handleScroll = (productId, direction) => {
        const container = imageScrollRef.current[productId];
        if (container) {
            const scrollAmount = 200; // Adjust this value as needed
            container.scrollLeft += direction * scrollAmount;
        }
    };
    return (
        <div className="product-view-cover" style={productViewCover}>
            <Layout.Section variant="oneThird">
                <div className="productView" style={productView}>
                    <div className="product-section-title" style={prodcutSectionTitle}>
                        <div className="product-section-btn" style={productSectionBtn}>
                            <Button variant="primary" size="10" >
                                1
                            </Button>
                        </div>
                        <div className="product-title" style={productTitle}>
                            <div>
                                <Text variant="headingLg" as="p" >
                                    Products
                                </Text>
                            </div>
                            <div className="product-section-txt" style={productSectionTxt}>
                                <Text variant="bodySm" as="p">Start here by selecting a product photo</Text>
                            </div>
                        </div>
                    </div>

                    <div className="product-card-cover" style={productCardCover}>
                        <Card title="ProductCard" >
                            <TextField
                                label="Title"
                                name="title"
                                value={title}
                                onChange={handleSearch}
                            />
                            <div className="product-inner-section" style={productInnerSection}>
                                <Text as="h2" variant="bodyMd">
                                    Status
                                </Text>
                                <Checkbox
                                    label="Active"
                                    checked={activeChecked}
                                    onChange={handleActive}
                                    style={{ display: 'block' }}
                                />
                                <Checkbox
                                    label="Archived"
                                    checked={archivedChecked}
                                    onChange={handleArchive}
                                    style={{ display: 'block' }}
                                />
                                <Checkbox
                                    label="Draft"
                                    checked={draftChecked}
                                    onChange={handleDraft}
                                    style={{ display: 'block' }}
                                />
                            </div>

                            <div className="vendors-selection" style={vendorSelection}>
                                <Select
                                    label="Vendors"
                                    options={options}
                                    onChange={handleSelectChange}
                                    value={selected}
                                />
                            </div>
                            <div className="product-filter" style={productFilter}>
                                <Button variant="primary" onClick={handleFilter}>Filter</Button>
                            </div>
                        </Card>
                    </div>
                    <div className="recent-added-product-cover" style={recentAddedProductCover}>

                        {!title && (<div className="recent-added-cover" style={recentAdded}>
                            <Text variant="headingLg" as="p" style={{ marginLeft: '18px' }}>
                                Recently added
                            </Text>
                        </div>
                        )}

                        <div className="load-product-cover" style={loadProductCover}>
                            {loadProducts?.map((product) => (
                                <>
                                    <React.Fragment key={product.node.id}>
                                        {product.node.images.edges.length > 0 && (
                                            <div className="main-product-div" style={mainProductDiv} >
                                                <Card>
                                                    <div className="pro-title" style={proTitle}>
                                                        <div className="load-product-title" style={loadProductTitle}>
                                                            <Text as="h2" variant="bodyMd">
                                                                {product.node.title}
                                                            </Text>
                                                        </div>
                                                        <div className="selectall-paginate" style={selectAllPaginate}>

                                                            <div className="prodcut-title-tag-selectall" style={productTitleTagSelectAll}>
                                                                <Button variant="plain" onClick={() => handleSelectAll(product)}>Select All</Button>
                                                            </div>
                                                            <div className="product-pagination-icon" style={productPaginationIcon}>
                                                                <Button onClick={() => handleScroll(product.node.id, -1)}>
                                                                    <Icon
                                                                        source={ChevronLeftMinor}
                                                                        tone="base"
                                                                    />
                                                                </Button>
                                                                <Button onClick={() => handleScroll(product.node.id, 1)}>
                                                                    <Icon
                                                                        source={ChevronRightMinor}
                                                                        tone="base"
                                                                    />
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="product-image-cover" style={productImageCover} ref={(ref) => (imageScrollRef.current[product.node.id] = ref)}>

                                                        {product.node.images.edges?.length > 0 && (
                                                            <div
                                                                id={`product-${product.node.id}`}
                                                                className="product-images"
                                                                style={productImage}
                                                            >

                                                                {product.node.images.edges?.map((image, index) => (
                                                                    <div className="thumbnail-inner-div" style={thumbnailInnerDiv} key={image.node.id}>
                                                                        <div className="thumbnail" style={thumbnail} >
                                                                            <CustomThumbnail
                                                                                id={product.node.id}
                                                                                index={index}
                                                                                source={image.node?.url != null ? image.node?.url : "https://cdn.shopify.com/s/files/1/0848/0440/3514/products/Main_52f8e304-92d9-4a36-82af-50df8fe31c69.jpg?v=1700660284"} // Provide a default image URL if 'url' is null or undefined
                                                                                size="large"
                                                                                alt={product.node.title}
                                                                                style={{ width: '144px', height: 'auto' }}
                                                                            />
                                                                        </div>
                                                                        <div className="thumbnail-checkbox-div" style={thumbnailCheckboxDiv}>
                                                                            <Checkbox
                                                                                checked={checkedIds.includes(image.node.id)}
                                                                                onChange={() => handleCheckboxChange(product.node.id, image.node.id, { id: image.node.id, url: image.node?.url, height: image.node.height, altText: image.node.altText, width: image.node.width })}
                                                                            />
                                                                        </div>

                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>

                                                </Card>
                                            </div>
                                        )}
                                    </React.Fragment>
                                </>
                            ))}

                            <div className="load-more-cover" style={loadMoreCover}>
                                {visibleCount < products.length && (
                                    <Button variant="primary" size="10" onClick={loadMore}>
                                        Load More
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </Layout.Section>
        </div>
    )
}

export default ProductCardView;
