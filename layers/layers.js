var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}'
            })
        });
var format_Per_1 = new ol.format.GeoJSON();
var features_Per_1 = format_Per_1.readFeatures(json_Per_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Per_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Per_1.addFeatures(features_Per_1);
var lyr_Per_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Per_1, 
                style: style_Per_1,
                popuplayertitle: 'Perú',
                interactive: false,
                title: '<img src="styles/legend/Per_1.png" /> Perú'
            });
var format_Redvial_2 = new ol.format.GeoJSON();
var features_Redvial_2 = format_Redvial_2.readFeatures(json_Redvial_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Redvial_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Redvial_2.addFeatures(features_Redvial_2);
var lyr_Redvial_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Redvial_2, 
                style: style_Redvial_2,
                popuplayertitle: 'Red vial',
                interactive: true,
                title: '<img src="styles/legend/Redvial_2.png" /> Red vial'
            });
var format_Cuerposdeagua_3 = new ol.format.GeoJSON();
var features_Cuerposdeagua_3 = format_Cuerposdeagua_3.readFeatures(json_Cuerposdeagua_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cuerposdeagua_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cuerposdeagua_3.addFeatures(features_Cuerposdeagua_3);
var lyr_Cuerposdeagua_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cuerposdeagua_3, 
                style: style_Cuerposdeagua_3,
                popuplayertitle: 'Cuerpos de agua',
                interactive: true,
                title: '<img src="styles/legend/Cuerposdeagua_3.png" /> Cuerpos de agua'
            });
var format_LineasFerreas_4 = new ol.format.GeoJSON();
var features_LineasFerreas_4 = format_LineasFerreas_4.readFeatures(json_LineasFerreas_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LineasFerreas_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LineasFerreas_4.addFeatures(features_LineasFerreas_4);
var lyr_LineasFerreas_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LineasFerreas_4, 
                style: style_LineasFerreas_4,
                popuplayertitle: 'Lineas Ferreas',
                interactive: true,
                title: '<img src="styles/legend/LineasFerreas_4.png" /> Lineas Ferreas'
            });
var format_Lima_5 = new ol.format.GeoJSON();
var features_Lima_5 = format_Lima_5.readFeatures(json_Lima_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lima_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lima_5.addFeatures(features_Lima_5);
var lyr_Lima_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lima_5, 
                style: style_Lima_5,
                popuplayertitle: 'Lima',
                interactive: true,
                title: '<img src="styles/legend/Lima_5.png" /> Lima'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_Per_1.setVisible(true);lyr_Redvial_2.setVisible(true);lyr_Cuerposdeagua_3.setVisible(true);lyr_LineasFerreas_4.setVisible(true);lyr_Lima_5.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_Per_1,lyr_Redvial_2,lyr_Cuerposdeagua_3,lyr_LineasFerreas_4,lyr_Lima_5];
lyr_Per_1.set('fieldAliases', {'fid': 'fid', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', });
lyr_Redvial_2.set('fieldAliases', {'Id': 'Id', 'Sentido': 'Sentido', 'Departamen': 'Departamen', 'cRegion': 'cRegion', 'estado': 'estado', 'Condicion': 'Condicion', 'Codigo': 'Codigo', 'Longitud': 'Longitud', });
lyr_Cuerposdeagua_3.set('fieldAliases', {'id': 'id', 'GLWD_ID': 'GLWD_ID', 'TYPE': 'TYPE', 'POLY_SRC': 'POLY_SRC', 'Area ': 'Area ', 'PERIM_KM': 'PERIM_KM', 'LONG_DEG': 'LONG_DEG', 'LAT_DEG': 'LAT_DEG', });
lyr_LineasFerreas_4.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'ID': 'ID', 'Nombre': 'Nombre', 'Tramo': 'Tramo', 'SUBTRAMO': 'SUBTRAMO', 'LABEL': 'LABEL', 'IDDPTO': 'IDDPTO', 'ANCHO': 'ANCHO', 'Electrific': 'Electrific', 'CODFERRO': 'CODFERRO', 'CODCONCES': 'CODCONCES', 'ALCANCE': 'ALCANCE', 'Estado': 'Estado', 'Titular': 'Titular', 'Administra': 'Administra', 'Longitud': 'Longitud', 'Shape_Leng': 'Shape_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_Lima_5.set('fieldAliases', {'Codigo': 'Codigo', 'Nombre': 'Nombre', 'Provincia': 'Provincia', 'Viviendas': 'Viviendas', 'Hogares': 'Hogares', 'Poblacion': 'Poblacion', });
lyr_Per_1.set('fieldImages', {'fid': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', });
lyr_Redvial_2.set('fieldImages', {'Id': 'TextEdit', 'Sentido': 'TextEdit', 'Departamen': 'TextEdit', 'cRegion': 'TextEdit', 'estado': 'Range', 'Condicion': 'TextEdit', 'Codigo': 'TextEdit', 'Longitud': 'TextEdit', });
lyr_Cuerposdeagua_3.set('fieldImages', {'id': 'TextEdit', 'GLWD_ID': 'TextEdit', 'TYPE': 'TextEdit', 'POLY_SRC': 'TextEdit', 'Area ': 'TextEdit', 'PERIM_KM': 'TextEdit', 'LONG_DEG': 'TextEdit', 'LAT_DEG': 'TextEdit', });
lyr_LineasFerreas_4.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'OBJECTID': 'TextEdit', 'ID': 'TextEdit', 'Nombre': 'TextEdit', 'Tramo': 'TextEdit', 'SUBTRAMO': 'TextEdit', 'LABEL': 'TextEdit', 'IDDPTO': 'TextEdit', 'ANCHO': 'TextEdit', 'Electrific': 'TextEdit', 'CODFERRO': 'TextEdit', 'CODCONCES': 'TextEdit', 'ALCANCE': 'TextEdit', 'Estado': 'TextEdit', 'Titular': 'TextEdit', 'Administra': 'TextEdit', 'Longitud': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', });
lyr_Lima_5.set('fieldImages', {'Codigo': 'TextEdit', 'Nombre': 'TextEdit', 'Provincia': 'TextEdit', 'Viviendas': 'TextEdit', 'Hogares': 'TextEdit', 'Poblacion': 'TextEdit', });
lyr_Per_1.set('fieldLabels', {'fid': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', });
lyr_Redvial_2.set('fieldLabels', {'Id': 'inline label - always visible', 'Sentido': 'inline label - always visible', 'Departamen': 'inline label - always visible', 'cRegion': 'hidden field', 'estado': 'inline label - always visible', 'Condicion': 'inline label - always visible', 'Codigo': 'inline label - always visible', 'Longitud': 'inline label - always visible', });
lyr_Cuerposdeagua_3.set('fieldLabels', {'id': 'inline label - always visible', 'GLWD_ID': 'hidden field', 'TYPE': 'hidden field', 'POLY_SRC': 'hidden field', 'Area ': 'inline label - always visible', 'PERIM_KM': 'hidden field', 'LONG_DEG': 'hidden field', 'LAT_DEG': 'hidden field', });
lyr_LineasFerreas_4.set('fieldLabels', {'OBJECTID_1': 'hidden field', 'OBJECTID': 'hidden field', 'ID': 'inline label - always visible', 'Nombre': 'inline label - always visible', 'Tramo': 'inline label - always visible', 'SUBTRAMO': 'hidden field', 'LABEL': 'hidden field', 'IDDPTO': 'hidden field', 'ANCHO': 'hidden field', 'Electrific': 'inline label - always visible', 'CODFERRO': 'hidden field', 'CODCONCES': 'hidden field', 'ALCANCE': 'hidden field', 'Estado': 'inline label - always visible', 'Titular': 'inline label - always visible', 'Administra': 'inline label - always visible', 'Longitud': 'inline label - always visible', 'Shape_Leng': 'hidden field', 'Shape_Le_1': 'hidden field', });
lyr_Lima_5.set('fieldLabels', {'Codigo': 'inline label - always visible', 'Nombre': 'inline label - always visible', 'Provincia': 'inline label - always visible', 'Viviendas': 'inline label - always visible', 'Hogares': 'inline label - always visible', 'Poblacion': 'inline label - always visible', });
lyr_Lima_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});