"""Export reviewed CSVs to a real XLSX using only the Python standard library."""
import csv
from pathlib import Path
from xml.etree.ElementTree import Element, SubElement, tostring
from zipfile import ZipFile, ZIP_DEFLATED

MAIN = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'
REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
PKG = 'http://schemas.openxmlformats.org/package/2006/relationships'
def xml(root):
    return tostring(root, encoding='utf-8', xml_declaration=True)
def col(index):
    result = ''
    while index:
        index, rem = divmod(index - 1, 26)
        result = chr(65 + rem) + result
    return result

sheets = [('Roadmap', 'seo-url-roadmap-reconciliation.csv'), ('Keywords', 'master-keyword-library.csv'), ('Engineer profiles', 'engineer-profile-seo-keywords.csv')]
types = Element('Types', xmlns='http://schemas.openxmlformats.org/package/2006/content-types')
SubElement(types, 'Default', Extension='rels', ContentType='application/vnd.openxmlformats-package.relationships+xml')
SubElement(types, 'Default', Extension='xml', ContentType='application/xml')
SubElement(types, 'Override', PartName='/xl/workbook.xml', ContentType='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml')
workbook = Element('workbook', xmlns=MAIN, attrib={'xmlns:r': REL})
sheetlist = SubElement(workbook, 'sheets')
rels = Element('Relationships', xmlns=PKG)
rootrels = Element('Relationships', xmlns=PKG)
SubElement(rootrels, 'Relationship', Id='rId1', Type=REL+'/officeDocument', Target='xl/workbook.xml')
target = Path('seo-url-roadmap-reconciliation.xlsx')
with ZipFile(target, 'w', ZIP_DEFLATED) as archive:
    for index, (title, filename) in enumerate(sheets, 1):
        SubElement(sheetlist, 'sheet', name=title, sheetId=str(index), attrib={'r:id': f'rId{index}'})
        SubElement(rels, 'Relationship', Id=f'rId{index}', Type=REL+'/worksheet', Target=f'worksheets/sheet{index}.xml')
        SubElement(types, 'Override', PartName=f'/xl/worksheets/sheet{index}.xml', ContentType='application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml')
        sheet = Element('worksheet', xmlns=MAIN)
        views = SubElement(sheet, 'sheetViews')
        view = SubElement(views, 'sheetView', workbookViewId='0')
        SubElement(view, 'pane', ySplit='1', topLeftCell='A2', activePane='bottomLeft', state='frozen')
        data = SubElement(sheet, 'sheetData')
        with open(filename, encoding='utf-8-sig', newline='') as source:
            rows = list(csv.reader(source))
        for number, values in enumerate(rows, 1):
            row = SubElement(data, 'row', r=str(number))
            for column, value in enumerate(values, 1):
                cell = SubElement(row, 'c', r=f'{col(column)}{number}', t='inlineStr')
                SubElement(SubElement(cell, 'is'), 't').text = value
        SubElement(sheet, 'autoFilter', ref=f'A1:{col(len(rows[0]))}{len(rows)}')
        archive.writestr(f'xl/worksheets/sheet{index}.xml', xml(sheet))
    archive.writestr('[Content_Types].xml', xml(types))
    archive.writestr('_rels/.rels', xml(rootrels))
    archive.writestr('xl/workbook.xml', xml(workbook))
    archive.writestr('xl/_rels/workbook.xml.rels', xml(rels))
with ZipFile(target) as archive:
    assert archive.testzip() is None
print(f'Created {target}: Roadmap, Keywords and Engineer profiles; original workbook untouched.')
