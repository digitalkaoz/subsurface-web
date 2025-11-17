import * as d3 from 'd3'
import type {DiveRecord} from "../storage/dives.ts";
import {dom} from "@remix-run/events";
import {hydrated, type Remix} from "@remix-run/dom";
import {routes} from "../../routes.ts";

type DiveRecordRect = {
    x: number
    y: number
    width: number
    height: number
    color: string
    record: DiveRecord
}

export const DiveChart = hydrated(
    routes.assets.href({path: 'dive-chart.js#DiveChart'}),
    function (this: Remix.Handle) {
        return ({
                    records,
                    width = 400,
                    height = 300,
                }: {
            records: DiveRecord[]
            width?: number
            height?: number
        }) => {
            let svgEl: SVGSVGElement | null = null
            let tooltipEl: HTMLDivElement | null = null

            function renderChart() {
                if (!svgEl || !records || records.length === 0) return
                const svg = d3.select(svgEl)
                svg.selectAll('*').remove()

                // Margins
                const margin = {top: 10, right: 10, bottom: 20, left: 40}
                const chartWidth = width - margin.left - margin.right
                const chartHeight = height - margin.top - margin.bottom

                // X scale: index of record
                const x = d3
                    .scaleBand()
                    .domain(records.map((_, i) => i.toString()))
                    .range([0, chartWidth])
                    .padding(0.1)

                // Y scale: depth (inverted, deeper is lower)
                const maxDepth = d3.max(records, (d) => d.depth) || 1
                const y = d3
                    .scaleLinear()
                    .domain([0, maxDepth])
                    .range([0, chartHeight])

                // Color scale: deeper = darker blue
                const color = d3
                    .scaleSequential(d3.interpolateBlues)
                    .domain([0, maxDepth])

                // Compute rects for each record
                const recordRects: DiveRecordRect[] = records.map((record, i) => {
                    const barHeight = y(record.depth)
                    return {
                        x: margin.left + (x(i.toString()) ?? 0),
                        y: margin.top + chartHeight - barHeight, // bars grow downward
                        width: x.bandwidth(),
                        height: barHeight,
                        color: color(record.depth),
                        record,
                    }
                })

                // Draw bars
                svg
                    .attr('width', width)
                    .attr('height', height)
                    .attr('viewBox', `0 0 ${width} ${height}`)

                const g = svg.append('g')

                g.selectAll('rect')
                    .data(recordRects)
                    .enter()
                    .append('rect')
                    .attr('x', (d: DiveRecordRect) => d.x)
                    .attr('y', (d: DiveRecordRect) => d.y)
                    .attr('width', (d: DiveRecordRect) => d.width)
                    .attr('height', (d: DiveRecordRect) => d.height)
                    .attr('fill', (d: DiveRecordRect) => d.color)
                    .attr('rx', 2)
                    .attr('ry', 2)
                    .on('mouseover', function (event: MouseEvent, d: DiveRecordRect) {
                        d3.select(this as SVGRectElement).attr('fill', d3.color(d.color)?.darker(1)?.toString() ?? d.color)
                        if (tooltipEl) {
                            tooltipEl.style.display = 'block'
                            tooltipEl.style.left = event.pageX + 10 + 'px'
                            tooltipEl.style.top = event.pageY - 20 + 'px'
                            tooltipEl.innerHTML =
                                `<strong>Record</strong><br/>Time: ${d.record.timestamp}<br/>Depth: ${d.record.depth} cm`
                        }
                    })
                    .on('mousemove', function (event: MouseEvent) {
                        if (tooltipEl) {
                            tooltipEl.style.left = event.pageX + 10 + 'px'
                            tooltipEl.style.top = event.pageY - 20 + 'px'
                        }
                    })
                    .on('mouseout', function (event: MouseEvent, d: DiveRecordRect) {
                        d3.select(this as SVGRectElement).attr('fill', d.color)
                        if (tooltipEl) {
                            tooltipEl.style.display = 'none'
                        }
                    })

                // Draw y axis (depth)
                const axisScale = d3
                    .scaleLinear()
                    .domain([0, maxDepth])
                    .range([chartHeight + margin.top, margin.top])
                const axis = d3.axisLeft(axisScale).ticks(5)
                svg
                    .append('g')
                    .attr('transform', `translate(${margin.left},0)`)
                    .call(axis)
                    .call((g) => g.select('.domain').remove())
                    .call((g) => g.selectAll('text').attr('font-size', 10))
                    .call((g) => g.selectAll('line').attr('stroke', '#bbb'))
            }

            // Ref callback for tooltip
            function tooltipRefCallback(el: HTMLDivElement | null) {
                tooltipEl = el
            }

            return (
                <div style={{position: 'relative', width, height}}>
                    <svg on={dom.click((event) => {
                        svgEl = event.currentTarget
                        renderChart()
                        this.update();
                    })
                    } style={{display: 'block'}}/>
                    <div
                        ref={tooltipRefCallback}
                        style={{
                            position: 'absolute',
                            pointerEvents: 'none',
                            background: 'rgba(0,0,0,0.8)',
                            color: '#fff',
                            padding: '6px 10px',
                            borderRadius: 4,
                            fontSize: 12,
                            display: 'none',
                            zIndex: 10,
                            minWidth: 120,
                        }}
                    />
                </div>
            )
        }
    })
