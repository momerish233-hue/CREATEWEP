var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_IRQ_adm1_1 = new ol.format.GeoJSON();
var features_IRQ_adm1_1 = format_IRQ_adm1_1.readFeatures(json_IRQ_adm1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IRQ_adm1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IRQ_adm1_1.addFeatures(features_IRQ_adm1_1);
var lyr_IRQ_adm1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IRQ_adm1_1, 
                style: style_IRQ_adm1_1,
                popuplayertitle: 'IRQ_adm1',
                interactive: true,
    title: 'IRQ_adm1<br />\
    <img src="styles/legend/IRQ_adm1_1_0.png" /> Al-Anbar<br />\
    <img src="styles/legend/IRQ_adm1_1_1.png" /> Al-Basrah<br />\
    <img src="styles/legend/IRQ_adm1_1_2.png" /> Al-Muthannia<br />\
    <img src="styles/legend/IRQ_adm1_1_3.png" /> Al-Qadisiyah<br />\
    <img src="styles/legend/IRQ_adm1_1_4.png" /> An-Najaf<br />\
    <img src="styles/legend/IRQ_adm1_1_5.png" /> Arbil<br />\
    <img src="styles/legend/IRQ_adm1_1_6.png" /> As-Sulaymaniyah<br />\
    <img src="styles/legend/IRQ_adm1_1_7.png" /> At-Ta\'mim<br />\
    <img src="styles/legend/IRQ_adm1_1_8.png" /> Babil<br />\
    <img src="styles/legend/IRQ_adm1_1_9.png" /> Baghdad<br />\
    <img src="styles/legend/IRQ_adm1_1_10.png" /> Dhi-Qar<br />\
    <img src="styles/legend/IRQ_adm1_1_11.png" /> Dihok<br />\
    <img src="styles/legend/IRQ_adm1_1_12.png" /> Diyala<br />\
    <img src="styles/legend/IRQ_adm1_1_13.png" /> Karbala\'<br />\
    <img src="styles/legend/IRQ_adm1_1_14.png" /> Maysan<br />\
    <img src="styles/legend/IRQ_adm1_1_15.png" /> Ninawa<br />\
    <img src="styles/legend/IRQ_adm1_1_16.png" /> Sala ad-Din<br />\
    <img src="styles/legend/IRQ_adm1_1_17.png" /> Wasit<br />\
    <img src="styles/legend/IRQ_adm1_1_18.png" /> <br />' });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'العراق',
                interactive: true,
    title: 'العراق<br />\
    <img src="styles/legend/_2_0.png" /> 12 - 25.4<br />\
    <img src="styles/legend/_2_1.png" /> 25.4 - 28.8<br />\
    <img src="styles/legend/_2_2.png" /> 28.8 - 30.6<br />\
    <img src="styles/legend/_2_3.png" /> 30.6 - 35.6<br />\
    <img src="styles/legend/_2_4.png" /> 35.6 - 42<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_IRQ_adm1_1.setVisible(true);lyr__2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_IRQ_adm1_1,lyr__2];
lyr_IRQ_adm1_1.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'TYPE_1': 'TYPE_1', 'ENGTYPE_1': 'ENGTYPE_1', 'NL_NAME_1': 'NL_NAME_1', 'VARNAME_1': 'VARNAME_1', });
lyr__2.set('fieldAliases', {'The station': 'The station', 'X': 'X', 'y': 'y', 'rainfull': 'rainfull', 'Humidity': 'Humidity', 'Evaporation': 'Evaporation', 'temprture': 'temprture', 'speed': 'speed', 'dirction': 'dirction', });
lyr_IRQ_adm1_1.set('fieldImages', {'ID_0': '', 'ISO': '', 'NAME_0': '', 'ID_1': '', 'NAME_1': '', 'TYPE_1': '', 'ENGTYPE_1': '', 'NL_NAME_1': '', 'VARNAME_1': '', });
lyr__2.set('fieldImages', {'The station': '', 'X': '', 'y': '', 'rainfull': '', 'Humidity': '', 'Evaporation': '', 'temprture': '', 'speed': '', 'dirction': '', });
lyr_IRQ_adm1_1.set('fieldLabels', {'ID_0': 'no label', 'ISO': 'no label', 'NAME_0': 'no label', 'ID_1': 'no label', 'NAME_1': 'no label', 'TYPE_1': 'no label', 'ENGTYPE_1': 'no label', 'NL_NAME_1': 'no label', 'VARNAME_1': 'no label', });
lyr__2.set('fieldLabels', {'The station': 'inline label - always visible', 'X': 'inline label - always visible', 'y': 'inline label - always visible', 'rainfull': 'inline label - always visible', 'Humidity': 'inline label - always visible', 'Evaporation': 'inline label - always visible', 'temprture': 'inline label - always visible', 'speed': 'inline label - always visible', 'dirction': 'inline label - always visible', });
lyr__2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});